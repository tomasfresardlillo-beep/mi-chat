// Lógica del chat (solo en el navegador, sin servidor)

// Nombres de las "cajitas" donde guardamos datos en localStorage
const CLAVE_NOMBRE = "mi-chat-nombre";
const CLAVE_MENSAJES = "mi-chat-mensajes";
const LARGO_MAXIMO = 1000;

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

let nombreActual = "";
let mensajes = [];

// ----- Leer y guardar en localStorage sin que el chat se rompa -----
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

// ----- Nombre -----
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
  if (nombre === "") {
    errorNombre.hidden = false;
    return;
  }
  guardar(CLAVE_NOMBRE, nombre);
  usarNombre(nombre);
});

botonCambiarNombre.addEventListener("click", mostrarPantallaNombre);

// ----- Mensajes -----

// Lee los mensajes guardados. Si están rotos o no son válidos, empieza vacío.
function cargarMensajes() {
  try {
    const datos = JSON.parse(leerGuardado(CLAVE_MENSAJES) || "[]");
    if (!Array.isArray(datos)) return [];
    return datos.filter(
      (m) =>
        m &&
        typeof m.texto === "string" &&
        typeof m.nombre === "string" &&
        typeof m.hora === "number"
    );
  } catch {
    return [];
  }
}

// Convierte la hora guardada (un número) en texto como "14:05"
function formatearHora(hora) {
  return new Date(hora).toLocaleTimeString([], {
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

  const hora = document.createElement("div");
  hora.className = "mensaje-hora";
  hora.textContent = formatearHora(mensaje.hora);

  burbuja.append(nombre, texto, hora);
  return burbuja;
}

function bajarAlFinal() {
  listaMensajes.scrollTop = listaMensajes.scrollHeight;
}

function dibujarMensajes() {
  listaMensajes.replaceChildren(...mensajes.map(crearBurbuja));
  bajarAlFinal();
}

function enviarMensaje() {
  const texto = entradaMensaje.value.trim();
  if (texto === "" || !nombreActual) return; // no se envían mensajes vacíos

  const mensaje = {
    texto: texto.slice(0, LARGO_MAXIMO),
    nombre: nombreActual,
    hora: Date.now(),
  };
  mensajes.push(mensaje);
  guardar(CLAVE_MENSAJES, JSON.stringify(mensajes));

  listaMensajes.append(crearBurbuja(mensaje));
  bajarAlFinal();
  entradaMensaje.value = "";
  entradaMensaje.focus();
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

// ----- Al abrir la página -----
mensajes = cargarMensajes();
const nombreGuardado = (leerGuardado(CLAVE_NOMBRE) || "").trim();
if (nombreGuardado) {
  usarNombre(nombreGuardado);
} else {
  mostrarPantallaNombre();
}
