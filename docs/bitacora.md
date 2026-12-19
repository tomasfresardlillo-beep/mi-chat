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
