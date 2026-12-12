# Cricket Stars (frontend)

A prototype web app with interesting stats about cricket's greatest players, plus a chat where you can ask your own questions (Jira: KAN-4).

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS.

## Features

- **Stat leaders**: leaderboards for Test and ODI runs, Test wickets and ODI hundreds.
- **Player explorer**: search by name, country or role, and switch between Test, ODI and T20I stats.
- **Player pages**: career totals, a per-format stats table and highlights at `/players/<id>`.
- **Chat**: ask questions in plain English. Answers come from OpenAI, grounded in the app's dataset. Without an API key, or if OpenAI is unavailable, the chat answers simple questions using keyword matching over the same data.

Stats are a bundled snapshot in [`src/data/players.ts`](src/data/players.ts) and are not updated live.

## Getting started

```bash
cd frontend
npm install
cp .env.example .env.local   # then set OPENAI_API_KEY (optional)
npm run dev
```

Open http://localhost:3000.

| Variable | Required | Description |
|---|---|---|
| `OPENAI_API_KEY` | No | Enables AI chat answers. It is only read on the server and never sent to the browser. |
| `OPENAI_MODEL` | No | OpenAI model to use. Default: `gpt-4o-mini`. |

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm test` | Unit tests (Vitest) |

## Project layout

```
src/
  app/
    page.tsx               Home: stat leaders and player explorer
    players/[id]/page.tsx  Player detail page (prerendered for every player)
    api/chat/route.ts      POST /api/chat: OpenAI with a local fallback
  components/              PlayerExplorer, StatLeaders, ChatWidget
  data/players.ts          Bundled player dataset
  lib/
    stats.ts               Search, leaderboards, totals, number formatting
    chat/                  Request validation, OpenAI client, prompt, keyword fallback
```

## Chat API

`POST /api/chat`

```json
{ "messages": [{ "role": "user", "content": "Who has the most Test wickets?" }] }
```

Response: `{ "reply": "...", "source": "openai" | "local" }`. Invalid requests get a 400 with `{ "error": "..." }`. The API accepts up to 20 messages of up to 1,000 characters each, and the last message must come from the user.
