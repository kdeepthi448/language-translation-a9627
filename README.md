# LinguaFlow — AI Language Translator

A polished, AI-powered language translation web application supporting 50+ languages. Built on TanStack Start (React) and deployed on Netlify.

## Features

- Translate text between 50+ languages
- Auto-detect source language
- Swap source and target languages
- Copy translated text to clipboard
- Text-to-speech for source and translated text (uses browser Web Speech API)
- Keyboard shortcut: `Ctrl+Enter` / `Cmd+Enter` to translate
- 5,000 character input limit with live counter

## Tech Stack

- **Framework:** TanStack Start (React + SSR)
- **AI:** Anthropic Claude (`claude-haiku-4-5`) via Netlify AI Gateway
- **Styling:** Tailwind CSS v4
- **Deployment:** Netlify

## Local Development

```bash
npm install
netlify dev --port 8889
```

Open [http://localhost:8889](http://localhost:8889).

> **Note:** The translation API requires Netlify AI Gateway, which is injected automatically in Netlify environments. Local dev via `netlify dev` emulates this.
