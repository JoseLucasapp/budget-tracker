# Leadtrux Budget Tracker

Leadtrux Budget Tracker is a polished personal budget tracker built for a front-end screening task. The application focuses on clean architecture, strong TypeScript usage, responsive UI, local persistence, dynamic summaries, and a lightweight service layer that simulates async API behavior.

## Highlights

- React + TypeScript with Hooks
- `useReducer`-driven state management
- Async service layer with dummy data and localStorage persistence
- Summary cards with dynamic totals and expense breakdown by category
- Full transaction CRUD flow
- Filters for type, category, and date range
- Responsive, premium-inspired dark UI
- Jest + React Testing Library coverage

## Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Jest
- React Testing Library

## Project structure

```txt
src/
  components/
    common/
    layout/
    summary/
    transactions/
  constants/
  hooks/
  services/
  tests/
  types/
  utils/
```

## Architecture notes

- **Components** are split by domain and responsibility to keep rendering concerns isolated.
- **Hooks** encapsulate state orchestration and derived data.
- **Services** mimic backend behavior through async functions and local persistence.
- **Utilities** contain pure business logic for filtering, formatting, validation, and summary calculations.
- **Types** centralize domain modeling to keep the app strongly typed and consistent.

This makes the UI easy to evolve while keeping the service layer replaceable with a real API later.

## Getting started

```bash
npm install
npm run dev
```

Open the local Vite URL shown in the terminal.

## Run tests

```bash
npm test
```

## Build for production

```bash
npm run build
```

## Notes

- Data is stored locally in the browser with `localStorage`.
- Invalid persisted data is sanitized and replaced with safe seed data.
- The UI intentionally stays focused and minimal to align with the screening brief.
