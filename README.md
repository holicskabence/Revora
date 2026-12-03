# Revora

Revora is a revenue dashboard for subscription businesses: recurring revenue, invoices, subscriptions and customers in one place. This version is the Angular frontend, running on sample data until the backend exists.

## Features

The screens are being rebuilt in Angular; this list grows with them.

## Tech stack

| Part | Technology |
|---|---|
| Frontend | Angular 22 (standalone, signals, zoneless), plain CSS on design tokens |
| Tests | Vitest |
| Lint and format | angular-eslint, Prettier |
| CI/CD | GitHub Actions, Azure Static Web Apps |

## Architecture

```text
docs/
  design.md                the design brief every screen follows
frontend/
  public/                  static files, translations, Azure Static Web Apps config
  src/app/
    components/            pages by feature, shared/ UI kit
    services/              xxx-store services holding the state
    models/  mocks/  utils/
  src/styles/              tokens.css and base.css
```

## Getting started

Requirements: Node 22.22 or 24.15 and later.

```bash
cd frontend
npm ci
npm start
```

The app runs at `http://localhost:4200`.

| Command | What it does |
|---|---|
| `npm run build` | production build into `frontend/dist/revora/browser` |
| `npm test` | unit tests (Vitest) |
| `npm run lint` | ESLint |
| `npm run format:check` | Prettier check, `npm run format` to fix |

## Configuration

The frontend has no configuration yet; all data is sample data in `frontend/src/app/mocks/`.

Deployment runs from `master` through `.github/workflows/frontend.yml` and needs the `AZURE_STATIC_WEB_APPS_API_TOKEN_AGREEABLE_SKY_002CC8003` repository secret.
