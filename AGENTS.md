# AGENTS.md

This document provides an overview of the project structure for developers and AI agents working on this codebase.

## Project Overview

LinguaFlow is a single-page AI translation tool supporting 50+ languages. Built with TanStack Start (React SSR) and deployed on Netlify, using the Anthropic Claude model via Netlify AI Gateway for server-side translation.

## Directory Structure

```
src/
  components/
    Translator.tsx     # Main UI component — language selectors, text areas, copy/TTS buttons
  routes/
    __root.tsx         # Root HTML shell (head tags, meta, page title)
    index.tsx          # Home route — renders <Translator />
    api/
      translate.ts     # Server-side POST endpoint that calls Claude for translation
  styles.css           # Global Tailwind CSS entry
public/
  favicon.ico
netlify.toml           # Build config
vite.config.ts         # Vite + TanStack Start + Netlify plugin setup
```

## Key Concepts

### File-Based Routing (TanStack Router)

Routes are defined by files in `src/routes/`:

- `__root.tsx` — Root layout wrapping all pages
- `index.tsx` — Route for `/`
- `api/translate.ts` — Server-only POST endpoint at `/api/translate`

### Translation API

`src/routes/api/translate.ts` handles POST requests with `{ text, sourceLang, targetLang }` and returns `{ translated }`. It calls the Anthropic SDK (zero-config via Netlify AI Gateway) using `claude-haiku-4-5`.

## Architecture Decisions

- **API route over Netlify Function:** The translation endpoint lives in `src/routes/api/translate.ts` using TanStack Start's `server.handlers` pattern — keeps the API co-located with the router.
- **AI Gateway:** No API key management needed — Netlify injects `ANTHROPIC_API_KEY` automatically. The `Anthropic()` constructor with no arguments picks this up.
- **Model choice:** `claude-haiku-4-5` is used for its speed and cost efficiency. Translation prompts are short, so a smaller model is appropriate.
- **Web Speech API:** Text-to-speech uses the browser's built-in `SpeechSynthesis` — no external TTS service required.

## Configuration Files

| File | Purpose |
|------|---------|
| `vite.config.ts` | Vite plugins: TanStack Start, Netlify, Tailwind |
| `tsconfig.json` | TypeScript config |
| `netlify.toml` | Build command, output directory, dev server settings |

## Coding Conventions

- TypeScript throughout; strict types on component props
- Tailwind CSS v4 for all styling (no CSS modules)
- TanStack Router file-based routing — route files live in `src/routes/`
- No comments unless the WHY is non-obvious
- Component names: PascalCase; utilities: camelCase; route files: kebab-case

## Adding Languages

Edit the `LANGUAGES` array in `src/components/Translator.tsx`. Add `{ code, label, flag }` entries — `code` must be the language name in English as it is passed directly to Claude in the translation prompt.

## Development Commands

```bash
netlify dev --port 8889   # Start local dev with Netlify AI Gateway emulation
npm run build             # Production build
```
