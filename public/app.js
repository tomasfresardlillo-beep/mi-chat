// Lógica del chat (solo en el navegador, sin servidor)

// Nombres de las "cajitas" donde guardamos datos en localStorage
const CLAVE_NOMBRE = "mi-chat-nombre";

// Elementos de la página que vamos a usar
const pantallaNombre = document.getElementById("pantalla-nombre");
const formNombre = document.getElementById("form-nombre");
const entradaNombre = document.getElementById("entrada-nombre");
const errorNombre = document.getElementById("error-nombre");
const saludo = document.getElementById("saludo");
const botonCambiarNombre = document.getElementById("boton-cambiar-nombre");

let nombreActual = "";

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

// ----- Al abrir la página -----
const nombreGuardado = (leerGuardado(CLAVE_NOMBRE) || "").trim();
if (nombreGuardado) {
  usarNombre(nombreGuardado);
} else {
  mostrarPantallaNombre();
}
