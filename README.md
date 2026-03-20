# Revora

A clean, client-side financial management dashboard built with vanilla HTML, CSS, and JavaScript — no frameworks, no build tools, no dependencies.

## Features

- **Overview** — Revenue metrics and key business KPIs at a glance
- **Subscriptions** — Track active, trialing, and past-due subscriptions with MRR data
- **Pricing & Plans** — Pricing tiers with monthly/yearly billing toggle
- **Invoices** — Invoice list with status filtering, search, and pagination
- **Revenue (MRR)** — Monthly recurring revenue tracking
- **Customers** — Customer management with LTV, plan, and churn status
- **Reports** — Analytics and reporting section
- **Settings & Support** — Configuration and help resources

## Tech Stack

| Layer | Technology |
|---|---|
| Markup | HTML5 |
| Styling | CSS3 with custom properties (Material Design 3 color system) |
| Logic | Vanilla JavaScript (ES6+) |
| Icons | Google Material Symbols Outlined |
| Font | Manrope (Google Fonts) |

No npm, no build step, no backend.

## Getting Started

```bash
git clone https://github.com/holicskabence/Revora.git
cd Revora
```

Then open `app.html` in any modern browser. That's it.

## Project Structure

```
Revora/
├── app.html   # Application markup and layout
├── app.css    # Styling and theming (~2 400 lines)
└── app.js     # Business logic and interactivity (~350 lines)
```

## Screenshots

> Dashboard and invoice management views

![Overview](https://placeholder.co/800x450?text=Revora+Dashboard)

## Notes

- All data is in-memory (mock data hardcoded in `app.js`) — changes do not persist on refresh
- Entirely client-side, no server required
- Tested in Chromium-based browsers and Firefox
