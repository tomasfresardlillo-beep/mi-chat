# Bitácora del proyecto

Registro de lo que hago cada día: qué cambié, qué funcionó y qué no.

## 2026-12-19
- Creé la estructura inicial del proyecto.
- Creé CLAUDE.md con la descripción del proyecto.
- Agregué reglas de trabajo a CLAUDE.md: ramas feature/ y fix/, commits pequeños en español, no subir .env, revisión con subagente antes de merge.
- Activé Git (rama main), hice el primer commit y subí el proyecto a GitHub como repo público mi-chat.
- Creé el subagente revisor (.claude/agents/revisor.md) en la rama feature/subagente-revisor.
- Creé el subagente tester (.claude/agents/tester.md) en la rama feature/subagente-tester. Abre el chat con netlify dev y prueba mensajes vacíos, muy largos, con emojis y con HTML. Todavía no hay caja de mensajes, así que por ahora reportará "no se pudo probar".
- El revisor pidió arreglos en el tester: ahora enciende netlify dev en segundo plano, guarda el número de tarea y lo apaga solo con ese número (herramienta TaskStop). Si no puede identificarlo con seguridad, no apaga nada y avisa. Agregué la lista de comandos permitidos en Bash.
- Revisé el tester completo. Quedaba una mención repetida de netstat y taskkill en el Paso 4 y la quité.
- Segunda revisión del revisor: "Listo para merge". Corregí 3 detalles de texto que señaló (cp prohibido en todos lados, TaskStop en prompts.md y esta bitácora).
- Uní la rama feature/subagente-tester a main (PR #2). El subagente tester ya está en main.
- Creé el subagente profe (.claude/agents/profe.md) en la rama feature/subagente-profe. Explica una parte del código como si la persona tuviera 14 años, con un ejemplo de la vida real. Solo tiene herramientas para leer (Read, Grep, Glob), así que no puede modificar archivos.
- El revisor revisó la rama feature/subagente-profe: "Listo para merge", nada que arreglar.
- En la rama style/titulo cambié el título de la página (public/index.html) de "Mi chat (en construcción)" a "Mi chat (pronto)" y abrí un Pull Request hacia main.
- El revisor revisó la rama style/titulo: "Listo para merge". Señaló 2 detalles menores: CLAUDE.md todavía dice "Mi chat (en construcción)", y la regla 2 no menciona ramas style/.
- Se unió la rama style/titulo a main (PR #4). Creé el issue #5 "Chat local" y la rama feature/chat-local.
- Hice la primera versión del chat solo en el navegador (sin servidor). Pide el nombre y lo recuerda. Muestra burbujas con nombre y hora: las mías a la derecha y en azul. Se envía con el botón o con Enter (Shift+Enter hace salto de línea). No deja enviar mensajes vacíos y acepta hasta 1000 caracteres. Guarda todo en localStorage y se adapta al celular. El texto se muestra con textContent para que el código HTML no se ejecute.
- Actualicé la descripción del proyecto en CLAUDE.md porque todavía decía "en construcción".
- El tester probó el chat local. La página carga bien y pasan las 4 pruebas (vacío, muy largo, emojis y HTML), pero las comprobó leyendo el código porque no hay servidor. Ideas para después: un contador "980/1000" y que la caja de texto crezca al escribir.
- El revisor revisó feature/chat-local: "Arreglar antes del merge". Falla grave: con dos pestañas abiertas se pierden mensajes, porque cada pestaña guarda su copia encima de la otra. Cosas menores: puede salir "Invalid Date" si la hora guardada está mal, el título todavía dice "(pronto)", y el commit 856ab7d no menciona todos los archivos que cambió.
- Arreglé lo que pidió el revisor (commit "fix: evita pérdida de mensajes entre pestañas"). Antes de guardar, el chat vuelve a leer localStorage y agrega el mensaje nuevo. Las pestañas escuchan el evento "storage" para actualizarse solas. Si la hora guardada no es válida, la burbuja no muestra la hora, así que ya no sale "Invalid Date". El título ahora dice "Mi chat". Lo probé con una simulación de dos pestañas: se guardan los mensajes de ambas.
- Segunda revisión del revisor en feature/chat-local: "Listo para merge". Ideas opcionales para después: que el lector de pantalla no vuelva a leer toda la lista, que no salte al final si estoy leyendo mensajes viejos, y cortar a 30 caracteres los nombres guardados.

## 2026-12-20
- Creé el issue #7 "Chat compartido": que varias personas puedan ver y enviar mensajes en el mismo chat desde distintos dispositivos.
- Creé la rama feature/chat-compartido desde main.
- Hice un plan para el chat compartido y lo aprobé.
- Instalé @netlify/blobs (un "cajón" de datos de Netlify) y creé la función del servidor netlify/functions/messages.js. Con GET devuelve los últimos 50 mensajes y con POST guarda uno nuevo. Cada mensaje va en su propia cajita, así dos mensajes enviados al mismo tiempo no se pisan. El servidor revisa que el nombre tenga de 1 a 20 caracteres y el mensaje de 1 a 300, y les pone la hora. Los caracteres se cuentan con Array.from, así un emoji cuenta como 1.
- Probé la función con curl y Node: rechaza nombre de 21, mensaje vacío, mensaje de 301, campos que faltan, JSON roto y DELETE. Acepta 300 emojis y rechaza 301. Envié 55 mensajes a la vez y no se perdió ninguno.
- Cambié app.js: envía con POST, pide mensajes nuevos cada 3 segundos (no pregunta si la pestaña está escondida) y solo redibuja si llegó algo nuevo. Los mensajes ya no se guardan en localStorage, solo el nombre. Si el envío falla, muestra un aviso y no borra lo escrito. Agregué un contador "0/300".
- Probé la página en Edge sin ventana: muestra los 50 mensajes del servidor, y un mensaje con <img onerror> y <script> se ve como texto y no se ejecuta.
- Actualicé CLAUDE.md porque decía "sin servidor" y "sin dependencias npm".
- Todavía no se probó enviar desde dos navegadores reales a la vez ni en el Netlify publicado.
- Borré del almacén local (.netlify/blobs-serve) los 61 mensajes de mis pruebas. Dejé los 3 escritos a mano (Tomas y fran).
- El tester probó feature/chat-compartido contra la función real: pasan las pruebas de mensajes vacíos, muy largos (300/301 letras y emojis, 10 000 letras), emojis, HTML, nombres de 20/21, JSON roto y métodos no permitidos. No falla nada. Dejó 7 mensajes de prueba con nombre "Tester...".
- El revisor revisó feature/chat-compartido: "Listo para merge". En app.js no hay funciones, listeners ni variables repetidas o sin usar, y no quedó código viejo de localStorage. Mejoras para después: borrar mensajes viejos (list() lee todos cada 3 segundos), límite de envíos por persona, que mostrarAviso reciba el tipo (hoy se repite el par de líneas 3 veces), cabecera Allow en el error 405, y un emoji con tono de piel cuenta como 2.
- Se unió la rama feature/chat-compartido a main (PR #8). Esto cerró el issue #7.
- Práctica de conflicto: creé las ramas style/titulo-azul y style/titulo-verde desde main. Cada una cambió de forma distinta la misma línea de public/style.css (el color del título h1). La azul se unió a main sin problemas. Al unir la verde, Git marcó un conflicto con <<<<<<<, ======= y >>>>>>>, porque no sabía qué color elegir. Lo resolví quedándome con el verde y con el commit "fix: resuelve conflicto de color del título". No se subió nada a GitHub. Después se reinició main con git reset, para dejarlo igual que en GitHub, así que esos cambios ya no están en main.
- Creé el tag v1.0 ("Chat local") en el commit donde se unió el chat local (PR #6) y el tag v2.0 ("Chat compartido") en el commit donde se unió el chat compartido (PR #8). Los subí a GitHub. Un tag es una etiqueta para encontrar fácil una versión.
- Creé los releases de v1.0 y v2.0 en GitHub, cada uno con la lista de PR que incluye: v1.0 trae los PR #1, #2, #3, #4 y #6, y v2.0 trae el PR #8. Un release es una página de GitHub que presenta una versión con sus notas.

## 2026-12-21
- El profe explicó public/app.js con el ejemplo de un diario mural. Notó dos detalles: un mensaje recién enviado puede tardar hasta 3 segundos en aparecer si ya había un pedido en camino, y dos personas con el mismo nombre verían los mensajes de la otra como propios.
- En la rama docs/readme reescribí el README en español simple: qué es el chat, el link de Netlify (https://mi-chat-kueu.netlify.app), cómo usarlo y cómo probarlo en el computador con npm install y npm run dev. Abrí el PR #9.
- Cambié el título de la sección a "Probar en tu computador". Un segundo pedido para arreglar el formato no necesitó cambios, porque el archivo ya estaba bien.
- El revisor revisó docs/readme: "Listo para merge". Todo lo que dice el README coincide con el código.
- En la rama fix/boton-enviar agregué 60px de espacio abajo de la barra de envío (padding-bottom en .barra-envio, public/style.css). En celulares la etiqueta "Powered by Netlify" tapaba el botón Enviar. Abrí un Pull Request hacia main. Todavía falta probarlo en un celular real.
- El revisor revisó fix/boton-enviar: "Listo para merge". Mejora opcional: los 60px también se ven en el computador como una franja blanca de más. Se podría aplicar solo en pantallas chicas con @media (max-width: 700px).
- El PR #10 se unió a main antes de que la nota de la revisión llegara, así que esa nota quedó solo en la rama fix/boton-enviar. La traje a main con la rama docs/bitacora-revision (PR #11). El revisor revisó docs/bitacora-revision: "Listo para merge".
- Probé el chat publicado en un celular real: el botón Enviar ya no queda tapado por la etiqueta "Powered by Netlify". Funciona.
