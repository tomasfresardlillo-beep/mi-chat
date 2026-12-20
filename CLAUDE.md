# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A web chat ("Mi chat") deployed on Netlify. It is a shared chat: it asks for the user's name (saved in `localStorage` under `mi-chat-nombre`), shows messages as bubbles with name and time, sends new messages with POST to `/.netlify/functions/messages`, and asks the server for the latest messages every 3 seconds. Messages are stored in Netlify Blobs, not in the browser. Limits, checked on the server: name 1–20 characters, message 1–300 characters, counted with `Array.from(texto).length` so an emoji counts as 1. User text must always be rendered with `textContent`, never `innerHTML`.

## Rules (from the owner — always follow)

1. **The owner is a beginner.** Explain everything in simple Spanish, including why a new file, command, or concept is needed.
2. **Never work directly on `main`.** Create a branch for each task: `feature/descripcion-corta` or `fix/descripcion-corta`.
3. **Make small commits** with Spanish messages that start with `feat:`, `fix:`, `docs:`, or `style:`, e.g. `feat: agrega caja de mensajes`.
4. **Never commit keys/secrets or the `.env` file.** Check `git status` before committing.
5. **Before proposing a merge**, ask the owner to run the reviewer subagent (`revisor`) on the branch.
6. **Log every step forward** in `docs/bitacora.md` (dated entries: what changed, what worked or failed).

## Commands

- `npm run dev` — runs `netlify dev` (static site + serverless functions locally). Requires the Netlify CLI: `npm install -g netlify-cli`.
- `npm install` — installs the only dependency, `@netlify/blobs`.
- There is no build step, linter, or test suite yet.

## Architecture

Configured in `netlify.toml`:

- `public/` — static frontend served as-is (plain HTML/CSS/JS, no framework or bundler). `index.html` loads `style.css` and `app.js`.
- `netlify/functions/` — Netlify serverless functions. `messages.js` handles GET (latest 50 messages) and POST (validates and saves one message, one blob per message so simultaneous sends don't overwrite each other). `package.json` has `"type": "module"` so functions use `import`/`export`. Anything that needs a secret, such as an AI/LLM API key, must go here and be called from `app.js` via `/.netlify/functions/<name>`. Never put it in `public/`, because everything there is visible to visitors.
- Secrets live in `.env` locally (gitignored) and in Netlify environment variables in production.


## Project logs

- `docs/bitacora.md` — progress log (see rule 6).
- `docs/prompts.md` — dated record of prompts given to the AI and their outcome.
