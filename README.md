# Kanban Board

A single-board Kanban project management web app. Drag cards between columns, rename columns, and add or delete cards. Opens with dummy data and does not persist changes.

## Features

- One board with five fixed columns (renamable)
- Cards with a title and details
- Drag and drop within and across columns
- Add and delete cards
- No auth, search, archive, or persistence

## Tech Stack

- Next.js (App Router, client-rendered)
- TypeScript, Tailwind CSS
- `@dnd-kit` for drag and drop
- Vitest + React Testing Library for unit tests
- Playwright for E2E tests

## Getting Started

The application lives in `frontend/`.

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Tests

From `frontend/`:

```bash
npm test           # unit tests
npm run test:e2e   # Playwright E2E
npm run build      # production build
```

## Project Structure

```
kanban/
  AGENTS.md        # requirements and conventions
  frontend/        # Next.js application
    src/
      app/         # layout and page
      components/  # Board, Column, Card, etc.
      hooks/       # useBoard
      lib/         # types, reducer, dummy data
    __tests__/     # unit tests
    e2e/           # Playwright specs
```

## Color Scheme

| Role | Hex |
|------|-----|
| Accent Yellow | `#ecad0a` |
| Blue Primary | `#209dd7` |
| Purple Secondary | `#753991` |
| Dark Navy | `#032147` |
| Gray Text | `#888888` |
