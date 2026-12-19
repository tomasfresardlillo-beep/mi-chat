# Mi chat

Chat web en construcción, publicado en Netlify.

## Estructura

```
public/              Lo que ve el usuario (HTML, CSS, JS)
netlify/functions/   Código que corre en el servidor de Netlify
.claude/agents/      Agentes personalizados de Claude Code
docs/                Bitácora y prompts del proyecto
netlify.toml         Configuración de Netlify
package.json         Datos del proyecto y dependencias
```

## Probar en local

1. Instala la CLI de Netlify: `npm install -g netlify-cli`
2. Ejecuta: `npm run dev`
3. Abre la dirección que aparece en la terminal.

## Publicar

Conecta el repositorio en Netlify. Él lee `netlify.toml` y publica la carpeta `public`.
