# Mi chat

Un chat web compartido: todas las personas que entran ven los mismos mensajes, desde cualquier computador o celular.

**Pruébalo aquí:** https://mi-chat-kueu.netlify.app

## Cómo usarlo

1. Abre el link.
2. Escribe tu nombre (de 1 a 20 caracteres) y presiona **Entrar**. El chat lo recuerda para la próxima vez.
3. Escribe un mensaje (de 1 a 300 caracteres) y presiona **Enviar** o la tecla **Enter**. Con **Shift + Enter** haces un salto de línea.
4. Tus mensajes salen a la derecha y en azul. Los de los demás, a la izquierda.
5. Cada 3 segundos el chat revisa si hay mensajes nuevos y muestra los últimos 50.

Para cambiar tu nombre, usa el botón **Cambiar nombre**.

## Cómo funciona

- Los mensajes se guardan en el servidor, en Netlify Blobs (un "cajón" de datos de Netlify).
- El servidor revisa cada mensaje antes de guardarlo y le pone la hora.
- Los mensajes siempre se muestran como texto, nunca como código, para que nadie pueda meter código peligroso.

## Probarlo en tu computador

Necesitas tener instalado [Node.js](https://nodejs.org).

1. Instala la herramienta de Netlify (solo la primera vez):
   ```
   npm install -g netlify-cli
   ```
2. Instala lo que necesita el proyecto (solo la primera vez):
   ```
   npm install
   ```
3. Enciende el chat:
   ```
   npm run dev
   ```
4. Abre la dirección que aparece en la terminal (normalmente http://localhost:8888).
5. Para apagarlo, presiona **Ctrl + C** en la terminal.

Los mensajes que escribas en tu computador se guardan solo ahí, en la carpeta `.netlify/`. No se mezclan con los del chat publicado.

## Estructura

```
public/              Lo que ve el usuario (HTML, CSS, JS)
netlify/functions/   Código que corre en el servidor de Netlify (messages.js)
.claude/agents/      Ayudantes de Claude Code (revisor, tester, profe)
docs/                Bitácora y prompts del proyecto
netlify.toml         Configuración de Netlify
package.json         Datos del proyecto y dependencias
```

## Publicar

El repositorio está conectado a Netlify. Netlify lee `netlify.toml`, publica la carpeta `public` y activa las funciones de `netlify/functions`.
