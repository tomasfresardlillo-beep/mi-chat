// Lógica del chat compartido.
// Los mensajes viven en el servidor (la función /.netlify/functions/messages).
// En localStorage solo guardamos tu nombre.

const CLAVE_NOMBRE = "mi-chat-nombre";
const URL_MENSAJES = "/.netlify/functions/messages";
const NOMBRE_MAXIMO = 20;
const TEXTO_MAXIMO = 300;
const CADA_CUANTO = 3000; // pedir mensajes nuevos cada 3 segundos

// Elementos de la página que vamos a usar
const pantallaNombre = document.getElementById("pantalla-nombre");
const formNombre = document.getElementById("form-nombre");
const entradaNombre = document.getElementById("entrada-nombre");
const errorNombre = document.getElementById("error-nombre");
const saludo = document.getElementById("saludo");
const botonCambiarNombre = document.getElementById("boton-cambiar-nombre");
const listaMensajes = document.getElementById("lista-mensajes");
const formMensaje = document.getElementById("form-mensaje");
const entradaMensaje = document.getElementById("entrada-mensaje");
const botonEnviar = document.getElementById("boton-enviar");
const contador = document.getElementById("contador");
const aviso = document.getElementById("aviso");

let nombreActual = "";
let mensajes = [];
let firmaActual = ""; // resumen de los mensajes dibujados, para saber si cambió algo
let pidiendo = false; // true mientras esperamos la respuesta de un GET
let enviando = false; // true mientras esperamos la respuesta de un POST

// Cuenta caracteres igual que el servidor: un emoji como 😀 cuenta como 1
function contarCaracteres(texto) {
  return Array.from(texto).length;
}

// ----- Leer y guardar el nombre en localStorage sin que el chat se rompa -----
function leerGuardado(clave) {
  try {
    return localStorage.getItem(clave);
  } catch {
    return null; // por ejemplo, si el navegador bloquea localStorage
  }
}

function guardar(clave, valor) {
  try {
    localStorage.setItem(clave, valor);
  } catch {
    // Si no se puede guardar, el chat sigue funcionando igual
  }
}

// ----- Avisos de error -----
function mostrarAviso(texto) {
  aviso.textContent = texto;
  aviso.hidden = false;
}

function ocultarAviso() {
  aviso.hidden = true;
  aviso.textContent = "";
}

// ----- Nombre -----
function nombreValido(nombre) {
  const largo = contarCaracteres(nombre);
  return largo >= 1 && largo <= NOMBRE_MAXIMO;
}

function mostrarPantallaNombre() {
  entradaNombre.value = nombreActual;
  errorNombre.hidden = true;
  pantallaNombre.hidden = false;
  entradaNombre.focus();
}

function usarNombre(nombre) {
  nombreActual = nombre;
  saludo.textContent = "Hola, " + nombre;
  pantallaNombre.hidden = true;
  dibujarMensajes(); // los míos cambian de lado si cambia el nombre
  entradaMensaje.focus();
}

formNombre.addEventListener("submit", (evento) => {
  evento.preventDefault(); // evita que la página se recargue
  const nombre = entradaNombre.value.trim();
  if (!nombreValido(nombre)) {
    errorNombre.hidden = false;
    return;
  }
  guardar(CLAVE_NOMBRE, nombre);
  usarNombre(nombre);
});

botonCambiarNombre.addEventListener("click", mostrarPantallaNombre);

// ----- Mensajes -----

// Revisa lo que llegó del servidor y se queda solo con los mensajes que
// tienen la forma correcta. Nunca confiamos a ciegas en datos de afuera.
function convertirMensajes(datos) {
  if (!datos || !Array.isArray(datos.mensajes)) return [];
  return datos.mensajes.filter(
    (m) =>
      m &&
      typeof m.id === "string" &&
      typeof m.texto === "string" &&
      typeof m.nombre === "string"
  );
}

// Convierte la hora (un número) en texto como "14:05".
// Si la hora no es válida, devuelve "" (texto vacío) para no mostrar "Invalid Date".
function formatearHora(hora) {
  if (!Number.isFinite(hora)) return "";
  const fecha = new Date(hora);
  if (Number.isNaN(fecha.getTime())) return "";
  return fecha.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Crea una burbuja. Usamos textContent (nunca innerHTML) para que,
// si alguien escribe código HTML, se vea como texto y no se ejecute.
function crearBurbuja(mensaje) {
  const burbuja = document.createElement("li");
  burbuja.className = "mensaje";
  if (mensaje.nombre === nombreActual) {
    burbuja.classList.add("mio");
  }

  const nombre = document.createElement("div");
  nombre.className = "mensaje-nombre";
  nombre.textContent = mensaje.nombre;

  const texto = document.createElement("div");
  texto.className = "mensaje-texto";
  texto.textContent = mensaje.texto;

  burbuja.append(nombre, texto);

  // La hora solo se muestra si es válida
  const textoHora = formatearHora(mensaje.hora);
  if (textoHora) {
    const hora = document.createElement("div");
    hora.className = "mensaje-hora";
    hora.textContent = textoHora;
    burbuja.append(hora);
  }

  return burbuja;
}

function bajarAlFinal() {
  listaMensajes.scrollTop = listaMensajes.scrollHeight;
}

function dibujarMensajes() {
  listaMensajes.replaceChildren(...mensajes.map(crearBurbuja));
  bajarAlFinal();
}

// Cambia la lista solo si de verdad llegó algo distinto.
// Así no redibujamos (ni bajamos al final) cada 3 segundos sin motivo.
function ponerMensajes(nuevos) {
  const firma = nuevos.map((m) => m.id).join(",");
  if (firma === firmaActual) return;
  firmaActual = firma;
  mensajes = nuevos;
  dibujarMensajes();
}

// Pide los últimos mensajes al servidor (GET)
async function pedirMensajes() {
  if (pidiendo) return; // si el pedido anterior no terminó, no lanzamos otro
  pidiendo = true;
  try {
    const respuesta = await fetch(URL_MENSAJES, { cache: "no-store" });
    if (!respuesta.ok) throw new Error("respuesta " + respuesta.status);
    ponerMensajes(convertirMensajes(await respuesta.json()));
    if (aviso.dataset.tipo === "conexion") ocultarAviso();
  } catch {
    mostrarAviso("No se pudo conectar con el servidor. Reintentando…");
    aviso.dataset.tipo = "conexion";
  } finally {
    pidiendo = false;
  }
}

// Envía un mensaje nuevo al servidor (POST)
async function enviarMensaje() {
  const texto = entradaMensaje.value.trim();
  if (texto === "" || !nombreActual || enviando) return; // no se envían mensajes vacíos

  if (contarCaracteres(texto) > TEXTO_MAXIMO) {
    mostrarAviso(`El mensaje puede tener como máximo ${TEXTO_MAXIMO} caracteres.`);
    aviso.dataset.tipo = "envio";
    return;
  }

  enviando = true;
  botonEnviar.disabled = true;
  try {
    const respuesta = await fetch(URL_MENSAJES, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre: nombreActual, texto }),
    });
    const datos = await respuesta.json().catch(() => ({}));
    if (!respuesta.ok) {
      // El servidor explica qué pasó (por ejemplo, "El nombre debe tener...")
      throw new Error(typeof datos.error === "string" ? datos.error : "");
    }

    // ¡Se guardó! Limpiamos la caja y pedimos la lista actualizada
    ocultarAviso();
    entradaMensaje.value = "";
    actualizarContador();
    await pedirMensajes();
  } catch (error) {
    // Si falla, NO borramos lo que escribiste, para que puedas reintentar
    mostrarAviso("No se pudo enviar. " + (error.message || "Revisa tu conexión."));
    aviso.dataset.tipo = "envio";
  } finally {
    enviando = false;
    botonEnviar.disabled = false;
    entradaMensaje.focus();
  }
}

formMensaje.addEventListener("submit", (evento) => {
  evento.preventDefault();
  enviarMensaje();
});

// Enter envía; Shift+Enter hace un salto de línea
entradaMensaje.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter" && !evento.shiftKey && !evento.isComposing) {
    evento.preventDefault();
    enviarMensaje();
  }
});

// ----- Contador "12/300" -----
function actualizarContador() {
  const largo = contarCaracteres(entradaMensaje.value.trim());
  contador.textContent = largo + "/" + TEXTO_MAXIMO;
  contador.classList.toggle("pasado", largo > TEXTO_MAXIMO);
}

entradaMensaje.addEventListener("input", actualizarContador);

// ----- Pedir mensajes nuevos cada 3 segundos -----
// Si la pestaña está escondida, no preguntamos (ahorra pedidos al servidor).
setInterval(() => {
  if (!document.hidden) pedirMensajes();
}, CADA_CUANTO);

// Al volver a la pestaña, preguntamos enseguida
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) pedirMensajes();
});

// ----- Al abrir la página -----
const nombreGuardado = (leerGuardado(CLAVE_NOMBRE) || "").trim();
if (nombreValido(nombreGuardado)) {
  usarNombre(nombreGuardado);
} else {
  // No hay nombre, o es más largo de 20 caracteres: lo pedimos de nuevo.
  // Dejamos el nombre viejo escrito en la caja para que solo tengas que acortarlo.
  mostrarPantallaNombre();
  entradaNombre.value = nombreGuardado;
}
pedirMensajes();
