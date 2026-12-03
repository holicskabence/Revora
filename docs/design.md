# Design brief

- **Who uses it, for what:** founders, finance and RevOps staff of subscription businesses check recurring revenue, invoices, renewals and customers several times a day, mostly on a laptop, sometimes on a phone between meetings.
- **Tone, in three words:** calm, exact, friendly.
- **Density:** the dashboard is a grid of panels, one question per panel (how much revenue, what is due, who renews); list screens are tables with 14px text, filters above the table, no cards per row.
- **Accent:** the Revora brand purple, `oklch(49% 0.21 275)` (`#4648d4`), for the primary action, links, the active navigation item, selection and focus. It is the brand colour of the product, so it is kept even though purple is otherwise avoided as a default accent.
- **Neutrals:** cool grey with a faint purple tint (hue 275); the page is a light grey step below the white panels, so panels need no border or shadow.
- **Charts:** series colours come from the `--clr-chart-*` tokens; the accent is the main series, the others are distinct hues of equal weight; negative values (churn) sit below the zero line, not in a status colour.
- **Font:** Manrope (variable, self-hosted), the font Revora already used; tabular numbers for every figure.
- **Radius:** 6px for controls, 8px for panels; full round only for avatars, badges and switches.
- **Themes:** light and dark, following the system setting.
- **Icons:** Lucide, outline, 16px next to body text and 20px in the navigation.
- **References:**
  - The ACRU finance dashboard shots (Dribbble): the panel grid, the large figure with its label under it, the bar chart with a hover tooltip, the half-ring gauge, the progress rows of the goal tracker, the compact transaction list and the collapsible sidebar group.
  - The first Revora version: the screens (overview, subscriptions, pricing, invoices, revenue, customers, reports, settings, support) and the brand purple.
- **Not:** a marketing page: no hero, no upgrade or promo panels, no tip panels with illustrations, no hatched or gradient fills, no shadows on panels.
