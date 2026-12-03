# Revora

Revora is a revenue dashboard for subscription businesses: recurring revenue, invoices, subscriptions and customers in one place. This version is the Angular frontend, running on sample data until the backend exists.

## Features

The screens are being rebuilt in Angular; this list grows with them.

- **Design system:** tokens for colour (OKLCH, light and dark theme), type, spacing and charts, and the shared components (button, icon button, badge, avatar, panel, field, input, select, segmented control, progress bar, skeleton, empty state). In development, `/dev/ui` shows every component in all its variants and states, with a theme switch.
- **Dashboard:** current MRR with a new, expansion and churned MRR chart (hover or focus a bar for its values), the movement totals against the previous period, upcoming renewals, the quarterly new MRR target, outstanding invoices, revenue by plan, the collection rate, revenue goals and recent payments. One period switch (7 days, 12 weeks, 12 months) drives the chart and its totals.
- **Revenue:** month-end MRR over the year as a line chart, the key figures (ARR, net new MRR, net revenue retention, gross churn, revenue per account) and the MRR bridge: what each month started with, gained, lost and ended with. The dashboard's 12-month chart uses the same history.
- **Reports:** CSV exports of invoices, customers, subscriptions and the MRR bridge, built in the browser.
- **Customers:** every account with plan, MRR, lifetime value, start date and health, searchable by name or email and filterable by health.
- **Subscriptions:** plan, billing interval, MRR, start and renewal date and state (active, trialing, past due, canceled), with a notice and a one-click filter when payments are past due.
- **Pricing and plans:** the four plans with their features, subscribers and MRR, priced monthly or yearly (two months free).
- **Invoices:** search by number, customer or email, filter by status (with counts), page through the list, and create an invoice as a draft or send it straight away. Wide screens show a table, narrow ones a compact list.
- **App shell:** a sidebar with a collapsible billing group that folds down to icons on desktop and opens as a drawer on phones, a top bar with search, notifications and the signed-in user, translated page titles and a not-found page.

## Tech stack

| Part | Technology |
|---|---|
| Frontend | Angular 22 (standalone, signals, zoneless), plain CSS on design tokens |
| UI | Manrope (self-hosted), Lucide icons, ngx-translate |
| Tests | Vitest |
| Lint and format | angular-eslint, Prettier |
| CI/CD | GitHub Actions, Azure Static Web Apps |

## Architecture

```text
docs/
  design.md                the design brief every screen follows
frontend/
  public/                  static files, i18n/ translations, Azure Static Web Apps config
  src/app/
    components/            pages by feature, shared/ UI kit, dev/ component showcase
    services/              xxx-api services (serve the sample data until the backend exists), xxx-store services holding the state
    models/  mocks/  pipes/  utils/
    dev.routes.ts          development-only routes, replaced by an empty list in production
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
