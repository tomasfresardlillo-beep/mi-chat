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

Resultado: no quedaban instrucciones viejas. Se quitó del Paso 4 una mención repetida de netstat y taskkill.
