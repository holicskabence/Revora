# Revora

Revora is a revenue dashboard for subscription businesses: recurring revenue, invoices, subscriptions and customers in one place. This version is the Angular frontend, running on sample data until the backend exists.

![Revora dashboard](docs/screenshots/dashboard-light.png)

## Features

- **Dashboard:** laid out after the reference design in `docs/design.md`. Current MRR with a new, expansion and churned MRR chart (bars, or a line of MRR over the period; hover or focus a bar for its values) and the movement totals against the previous period; the quarterly new MRR target; the overdue invoices to chase; revenue by plan; the collection rate gauge; revenue goals; the payout account with the next payout date and quick actions; recent payments. One period switch (7 days, 30 days, 12 weeks, 12 months) drives the chart and its totals.
- **Customers:** every account with plan and seats, MRR and its change since last month, lifetime value, start date and health (with the reason when an account is at risk), searchable by name or email and filterable by health. Beside the list, the health mix and the at-risk accounts, largest first. Add a customer with their billing email, tax ID, contact person, phone and address, plan, billing interval and seats, and internal notes; a summary shows the recurring revenue they add. A new customer can be invoiced straight away, and their address and tax ID appear on the invoice.
- **Invoices:** search by number, customer or email, filter by status (with counts), page through the list. Each invoice shows its payment terms and how far its due date is; beside the list, open receivables by days past due and the pending invoices due next. Wide screens show a table, narrow ones a compact list.
- **Invoice editor:** bill an existing customer or someone new; the next invoice number, issue date, payment terms that set the due date (or a custom date) and a reference or PO number; items with quantity, unit price and tax rate per line, added by hand or from the plan and add-on catalog, duplicated or removed; a discount as a percentage or an amount; accepted payment methods, automatic reminders, a note and footer for the customer and an internal memo. A live preview shows the invoice as the customer gets it, with the totals worked out as you type. Save it as a draft or create and send it.
- **Invoice details:** the invoice document with its status, a summary of the amount and due date, its activity (created, sent, overdue, reminded, paid) and the internal memo. Send a draft, send a payment reminder, mark it as paid, or print it or save it as a PDF.
- **Subscriptions:** plan, billing interval, MRR, payment method, start and renewal date (with how far away it is) and state (active, trialing, past due, canceled), with a notice and a one-click filter when payments are past due. Beside the list, MRR by plan and the renewals and trial ends in the next 30 days.
- **Pricing and plans:** the four plans with their features, subscribers and MRR, priced monthly or yearly (two months free); a feature comparison across the plans (on phones it scrolls sideways with the feature names pinned), the add-ons with their sales, and the recent upgrades and downgrades.
- **Revenue:** month-end MRR over the year as a line chart, the key figures (ARR, net new MRR, net revenue retention, gross churn, revenue per account) and the MRR bridge: what each month started with, gained, lost and ended with. The dashboard's 12-month chart uses the same history.
- **Reports:** CSV exports of invoices, customers, subscriptions and the MRR bridge, built in the browser, with the team's recent downloads, export activity over the last 30 days and the reports scheduled for email.
- **Settings:** tabs for your profile (photo upload, PNG or JPG up to 2 MB, shown in the top bar) and theme; company details and logo, previewed as the invoice header; invoice defaults (number prefix, payment term, tax rate, payment methods, reminders, notes and footer) next to your plan and next invoice; the team with invitations limited to the free seats; email notification switches; and security with password change, two-step sign-in and active sessions you can sign out.
- **Support:** your support requests with their status and assignee, the status of Revora's services, answers to common questions and a way to email the team.
- **App shell:** a sidebar with a collapsible billing group (with the number of overdue invoices), the workspace plan card, and a toggle that folds it down to icons; on phones it opens as a drawer. A top bar with search, a light and dark mode switch, settings, the signed-in user and a create invoice shortcut; translated page titles and a not-found page.
- **Design system:** tokens for colour (OKLCH, light and dark theme), type, spacing and charts, and the shared components in `components/shared/`. In development, `/dev/ui` shows every shared component in all its variants and states, with a theme switch.

## Screenshots

| | |
|---|---|
| ![Dashboard in the dark theme](docs/screenshots/dashboard-dark.png) | ![Invoices](docs/screenshots/invoices.png) |
| ![Revenue](docs/screenshots/revenue.png) | |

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
  screenshots/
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

The frontend has no configuration yet; all data is sample data in `frontend/src/app/mocks/`, served with a short delay so the loading states show.

Deployment runs from `master` through `.github/workflows/frontend.yml` and needs the `AZURE_STATIC_WEB_APPS_API_TOKEN_AGREEABLE_SKY_002CC8003` repository secret.
