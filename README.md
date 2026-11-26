[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/slur-hunter/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/slur-hunter/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

# HomeLedger — Household Budget Site

A household budget site for the Wijaya family, built as plain static files
with no build step and no network requests. One fixed dataset drives every
view, so the figures always agree: November 2026 income of $4,850 from three
sources, $3,080 of spending across eight categories, and a 36.5% savings
rate.

Six working sections:

- **Dashboard** — income vs spending, savings rate, a six-month cash-flow
  chart, a category breakdown chart, budget health and upcoming bills.
- **Transactions** — a 48-line November ledger with an add form that really
  adds rows and updates the totals, category filter, text search and delete.
  Changes persist in localStorage.
- **Budgets** — planned vs spent per category with progress bars and
  over/under badges computed from the ledger.
- **Goals** — four savings goals with a contribute control that really moves
  the progress.
- **Bills** — nine recurring bills with a paid/unpaid toggle that really
  changes state.
- **Reports** — a six-month trend, a November vs October category
  comparison, and insights computed from the data.

All charts are SVG drawn in code. The layout is responsive: on a phone the
nav scrolls horizontally and the cards stack.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. Use `--port <n>` for another port.
