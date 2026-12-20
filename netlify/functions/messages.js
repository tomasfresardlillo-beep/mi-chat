// Función del servidor para el chat compartido.
// Vive en /.netlify/functions/messages
//   GET  -> devuelve los últimos 50 mensajes (del más viejo al más nuevo)
//   POST -> guarda un mensaje nuevo: { "nombre": "...", "texto": "..." }
// Los mensajes se guardan en Netlify Blobs, un "cajón" de datos de Netlify.

import { getStore } from "@netlify/blobs";

const NOMBRE_MAXIMO = 20;
const TEXTO_MAXIMO = 300;
const CUANTOS_DEVOLVER = 50;
const PEDIDO_MAXIMO = 5000; // tamaño máximo del pedido, para no leer cosas gigantes

// "strong" significa que, apenas se guarda un mensaje, todos lo pueden leer.
function abrirCajon() {
  return getStore({ name: "mensajes", consistency: "strong" });
}

// Responde con datos en formato JSON
function responder(datos, estado = 200) {
  return new Response(JSON.stringify(datos), {
    status: estado,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store", // que nadie guarde una copia vieja
    },
  });
}

// Cuenta caracteres de verdad: así un emoji como 😀 cuenta como 1.
function contarCaracteres(texto) {
  return Array.from(texto).length;
}

// Revisa un dato que llegó del navegador.
// Devuelve el texto limpio, o null si no sirve.
function limpiar(valor, maximo) {
  if (typeof valor !== "string") return null;
  const limpio = valor.trim();
  const largo = contarCaracteres(limpio);
  if (largo < 1 || largo > maximo) return null;
  return limpio;
}

// Nombre único para cada mensaje: la hora (con ceros adelante para que se
// ordenen bien) y unas letras al azar. Así dos mensajes enviados al mismo
// tiempo nunca se pisan.
function crearClave(hora) {
  const azar = Math.random().toString(36).slice(2, 10);
  return String(hora).padStart(15, "0") + "-" + azar;
}

async function leerMensajes() {
  const cajon = abrirCajon();
  const { blobs } = await cajon.list();
  const claves = blobs
    .map((b) => b.key)
    .sort()
    .slice(-CUANTOS_DEVOLVER);

  const mensajes = await Promise.all(
    claves.map((clave) => cajon.get(clave, { type: "json" }))
  );
  // Si alguno no se pudo leer (null), lo saltamos
  return mensajes.filter(Boolean);
}

async function guardarMensaje(pedido) {
  const cuerpo = await pedido.text();
  if (cuerpo.length > PEDIDO_MAXIMO) {
    return responder({ error: "El mensaje es demasiado grande." }, 413);
  }

  let datos;
  try {
    datos = JSON.parse(cuerpo);
  } catch {
    return responder({ error: "Los datos no tienen el formato correcto." }, 400);
  }
  if (!datos || typeof datos !== "object") {
    return responder({ error: "Los datos no tienen el formato correcto." }, 400);
  }

  const nombre = limpiar(datos.nombre, NOMBRE_MAXIMO);
  if (nombre === null) {
    return responder(
      { error: `El nombre debe tener entre 1 y ${NOMBRE_MAXIMO} caracteres.` },
      400
    );
  }

  const texto = limpiar(datos.texto, TEXTO_MAXIMO);
  if (texto === null) {
    return responder(
      { error: `El mensaje debe tener entre 1 y ${TEXTO_MAXIMO} caracteres.` },
      400
    );
  }

  // La hora la pone el servidor, no el navegador
  const hora = Date.now();
  const clave = crearClave(hora);
  const mensaje = { id: clave, nombre, texto, hora };
  await abrirCajon().setJSON(clave, mensaje);

  return responder({ mensaje }, 201);
}

export default async (pedido) => {
  try {
    if (pedido.method === "GET") {
      return responder({ mensajes: await leerMensajes() });
    }
    if (pedido.method === "POST") {
      return await guardarMensaje(pedido);
    }
    return responder({ error: "Método no permitido." }, 405);
  } catch (error) {
    console.error(error); // se ve en los registros de Netlify, no en el navegador
    return responder({ error: "Algo falló en el servidor." }, 500);
  }
};
