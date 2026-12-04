# Design brief

The reference is the ACRU finance dashboard (Dribbble shots the owner supplied). Screens match it closely: layout, card shapes, chart forms, sidebar and top bar. Only two things differ on purpose: the Revora purple replaces the reference green, and the content is Revora's (recurring revenue, invoices, subscriptions, customers). Where this brief departs from the coding guide's default UI rules (radius scale, thin chart marks, no texture, no decorative tiles), it is because the owner asked for the reference look.

- **Who uses it, for what:** founders, finance and RevOps staff of subscription businesses check recurring revenue, invoices, renewals and customers several times a day, mostly on a laptop, sometimes on a phone between meetings.
- **Tone, in three words:** calm, exact, friendly.
- **Frame:** on desktop the sidebar sits on white; the content area is a light grey inset with a 24px corner; white panels with 16px corners sit on it without borders or shadows. Phones show the grey area full width and open the sidebar as a drawer.
- **Density:** the dashboard is a grid of panels with a right-hand column (payout account and quick actions, recent payments), like the reference; list screens are tables with 14px text, filters above the table, a compact list on narrow screens.
- **Accent:** the Revora brand purple, `oklch(49% 0.21 275)` (`#4648d4`), wherever the reference uses its green: the main chart series, progress bars, the gauge, the payout card, the brand mark, primary buttons and focus. Status colours (paid, overdue, trends) keep their meaning.
- **Neutrals:** cool grey with a faint purple tint (hue 275). The active navigation item is a grey pill with a dark marker, as in the reference.
- **Charts:** wide, rounded bars; every bar is grey except the active one (the latest period, or the hovered or focused one), which shows its series colours with diagonal hatching; segments are separated by small gaps. Progress bars, the plan bar and the gauge segments are thick, rounded and hatched. The gauge is five blocks running from light to dark purple. Series colours come from the `--clr-chart-*` tokens, the hatching from `--hatch-image`.
- **Font:** Manrope (variable, self-hosted); large figures in semibold, panel titles in medium, tabular numbers in tables and totals.
- **Radius:** 6px small parts (bar segments, tiles), 10px controls, 16px panels, 24px the content frame; full round for avatars and badges.
- **Themes:** light and dark, following the system setting or the choice in Settings.
- **Icons:** Lucide, outline, 16px next to body text and 20px in the navigation and quick actions.
- **Reference panels and their Revora counterparts:** balance chart → MRR movement chart; income, expenses, savings → new, expansion and churned MRR; spending limit → quarterly new MRR target; quick tips → the overdue invoices to chase; cost analysis → revenue by plan; financial health → collection rate; goal tracker → revenue goals; my card and quick payment → payout account, quick actions and renewing customers; transaction history → recent payments; upgrade card → the workspace plan and its seats.
