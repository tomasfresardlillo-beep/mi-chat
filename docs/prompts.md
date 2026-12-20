# Prompts usados

Aquí guardo los prompts que le doy a la IA y lo que salió de ellos.

## 2026-12-19 — Estructura inicial
> Crea esta estructura: public/ con index.html, style.css y app.js; netlify/functions/ vacía; .claude/agents/ vacía; docs/ con bitacora.md y prompts.md; netlify.toml, package.json, .gitignore y README en español.

Resultado: estructura creada.

## 2026-12-19 — Subagente revisor
> Crea el subagente revisor en .claude/agents/revisor.md, en español y pensado para un principiante. Debe revisar git diff main y buscar errores, claves o datos privados, mensajes sin validar y código difícil de entender. Responde con lista corta: qué está bien, qué arreglar y por qué. Solo lee y usa git.

Resultado: subagente creado con herramientas Read, Grep, Glob y Bash (solo git de lectura).

## 2026-12-19 — Subagente tester
> Crea la rama feature/subagente-tester desde main. Luego crea el subagente de proyecto tester en .claude/agents/tester.md, en español y pensado para un principiante. Debe abrir el chat con netlify dev, probar enviar mensajes vacíos, muy largos, con emojis y con código HTML, y reportar qué falla.

Resultado: subagente creado con herramientas Bash, Read, Grep, Glob y TaskStop (sin Edit ni Write: prueba y reporta, no arregla).

## 2026-12-19 — Arreglo del encendido y apagado del tester
> Arregla el archivo .claude/agents/tester.md con estos cambios: 1) cuando encienda el chat con netlify dev, que lo haga en segundo plano y guarde el número de esa tarea, para apagarlo después con ese mismo número; 2) al apagar, que nunca cierre un programa que no haya encendido él; si no puede identificarlo con seguridad, que no lo apague y avise; 3) que la lista de comandos permitidos en Bash quede escrita con claridad en el archivo.

Resultado: el tester enciende netlify dev en segundo plano, guarda el número de tarea y lo apaga con TaskStop. Si no puede identificarlo, no apaga nada y avisa. Se agregó la lista de comandos permitidos en Bash.

## 2026-12-19 — Limpieza de instrucciones repetidas del tester
> Muéstrame el archivo .claude/agents/tester.md completo. Revisa si quedó alguna instrucción vieja o repetida: en el Paso 1 debe haber una sola lista de pasos, y en el Paso 4 no debe aparecer taskkill ni netstat para apagar. Si encuentras algo viejo, bórralo.

Resultado: quedaba una mención repetida de netstat y taskkill en el Paso 4 y se quitó; el resto estaba bien.

## 2026-12-19 — Subagente profe
> Crea la rama feature/subagente-profe desde main. Luego crea el subagente de proyecto profe en .claude/agents/profe.md, en español simple y pensado para un principiante. Su tarea es explicar una parte del código como si la persona tuviera 14 años, usando un ejemplo de la vida real. No debe modificar archivos. Muéstrame el archivo y explícame su configuración. Haz los commits en español con prefijos feat: o docs:, y anota en docs/bitacora.md que se unió el subagente tester (PR #2) a main.

Resultado: subagente creado con herramientas Read, Grep y Glob (sin Bash, Edit ni Write: solo lee y explica).

## 2026-12-19 — Chat local (issue #5)
> Plan: Quiero la primera versión del chat, solo en el navegador, sin servidor. Al entrar pide el nombre y lo recuerda. Muestra los mensajes en burbujas con nombre y hora; los míos a la derecha y de otro color. Cuadro de texto abajo, se envía con el botón o con Enter, y no permite mensajes vacíos. Guarda los mensajes en localStorage para que no se borren al recargar. Debe verse bien en celular. Primero el plan, espera mi OK.

Resultado: primero se hizo un plan y se aprobó. Luego se hizo el chat en la rama feature/chat-local: nombre recordado, burbujas (las mías a la derecha y en azul), Enter para enviar, sin mensajes vacíos, límite de 1000 caracteres, mensajes guardados en localStorage y diseño para celular.

## 2026-12-20 — Chat compartido (issue #7)
> Plan: Quiero que el chat sea compartido. Crea una Netlify Function en netlify/functions/messages.js que con GET devuelva los últimos 50 mensajes y con POST guarde uno nuevo, usando Netlify Blobs (@netlify/blobs). Valida en el servidor: nombre de máximo 20 caracteres, mensaje de 1 a 300 caracteres. Cambia app.js para enviar con POST y pedir mensajes nuevos cada 3 segundos. Muestra los mensajes como texto, nunca como HTML, para que nadie pueda inyectar código. Explícame el plan con un dibujo simple de cómo viaja un mensaje. Primero el plan, espera mi OK.

> OK, apruébalo. Ajusta el conteo de caracteres para que cada emoji cuente como 1, usando Array.from(texto).length en el servidor.

Resultado: primero se hizo un plan con un dibujo y se aprobó. En la rama feature/chat-compartido se creó la función messages.js con Netlify Blobs (un mensaje por cajita, validación en el servidor, la hora la pone el servidor) y se conectó app.js con POST y consultas cada 3 segundos. El conteo con Array.from se usa en el servidor y también en el navegador, y se agregó un contador "0/300".
