# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A web chat ("Mi chat") deployed on Netlify. Current version is a browser-only chat (no server yet): it asks for the user's name, shows messages as bubbles with name and time, and saves the name and messages in `localStorage` (keys `mi-chat-nombre` and `mi-chat-mensajes`). User text must always be rendered with `textContent`, never `innerHTML`.

## Rules (from the owner — always follow)

1. **The owner is a beginner.** Explain everything in simple Spanish, including why a new file, command, or concept is needed.
2. **Never work directly on `main`.** Create a branch for each task: `feature/descripcion-corta` or `fix/descripcion-corta`.
3. **Make small commits** with Spanish messages that start with `feat:`, `fix:`, `docs:`, or `style:`, e.g. `feat: agrega caja de mensajes`.
4. **Never commit keys/secrets or the `.env` file.** Check `git status` before committing.
5. **Before proposing a merge**, ask the owner to run the reviewer subagent (`revisor`) on the branch.
6. **Log every step forward** in `docs/bitacora.md` (dated entries: what changed, what worked or failed).

## Commands

- `npm run dev` — runs `netlify dev` (static site + serverless functions locally). Requires the Netlify CLI: `npm install -g netlify-cli`.
- There is no build step, linter, or test suite yet. There are no npm dependencies.

## Architecture

Configured in `netlify.toml`:

- `public/` — static frontend served as-is (plain HTML/CSS/JS, no framework or bundler). `index.html` loads `style.css` and `app.js`.
- `netlify/functions/` — Netlify serverless functions (empty for now). Anything that needs a secret, such as an AI/LLM API key, must go here and be called from `app.js` via `/.netlify/functions/<name>`. Never put it in `public/`, because everything there is visible to visitors.
- Secrets live in `.env` locally (gitignored) and in Netlify environment variables in production.

`.gitkeep` files keep the empty `netlify/functions/` and `.claude/agents/` folders in git. Delete them once those folders hold real files.

## Project logs

- `docs/bitacora.md` — progress log (see rule 6).
- `docs/prompts.md` — dated record of prompts given to the AI and their outcome.
