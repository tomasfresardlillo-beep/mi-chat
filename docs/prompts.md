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

Resultado: subagente creado con herramientas Bash, Read, Grep y Glob (sin Edit ni Write: prueba y reporta, no arregla).
