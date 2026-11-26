// HomeLedger views — every view is a function of one computed context object.
// All charts are SVG drawn in code from the same dataset; no images, no network.

export function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export function fmt(n) {
  return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function fmt0(n) {
  return '$' + Math.round(Number(n)).toLocaleString('en-US');
}

export function pct(n) {
  return (Math.round(n * 10) / 10).toFixed(1) + '%';
}

function niceDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months[m - 1] + ' ' + d + ', ' + y;
}

function shortDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months[m - 1] + ' ' + d;
}

// ---------------------------------------------------------------- charts

const GREEN = '#1d6b3c';
const GREEN_DARK = '#14532d';
const AMBER = '#d97706';
const AMBER_LIGHT = '#f59e0b';
const CREAM_BAR = '#e8dcc3';

// Grouped bar chart: income vs spending across months. SVG, drawn in code.
export function cashFlowChart(months) {
  const W = 560, H = 250, padL = 52, padB = 28, padT = 18;
  const max = Math.max(...months.map((m) => Math.max(m.income, m.spending))) * 1.1;
  const chartH = H - padT - padB;
  const chartW = W - padL - 8;
  const slot = chartW / months.length;
  const barW = Math.min(26, slot / 3);
  let bars = '';
  let labels = '';
  months.forEach((m, i) => {
    const cx = padL + slot * i + slot / 2;
    const ih = (m.income / max) * chartH;
    const sh = (m.spending / max) * chartH;
    bars += `<rect x="${(cx - barW - 3).toFixed(1)}" y="${(padT + chartH - ih).toFixed(1)}" width="${barW}" height="${ih.toFixed(1)}" rx="3" fill="${GREEN}"><title>${esc(m.month)} income ${fmt0(m.income)}</title></rect>`;
    bars += `<rect x="${(cx + 3).toFixed(1)}" y="${(padT + chartH - sh).toFixed(1)}" width="${barW}" height="${sh.toFixed(1)}" rx="3" fill="${AMBER}"><title>${esc(m.month)} spending ${fmt0(m.spending)}</title></rect>`;
    labels += `<text x="${cx.toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="12" fill="#5b5344">${esc(m.month.replace(' 2026', ''))}</text>`;
  });
  let grid = '';
  for (let g = 0; g <= 4; g++) {
    const v = (max / 1.1 / 4) * g;
    const y = padT + chartH - (v / max) * chartH;
    grid += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - 8}" y2="${y.toFixed(1)}" stroke="#e5dcc8" stroke-width="1"/><text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#8a7f68">$${Math.round(v / 1000)}k</text>`;
  }
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Monthly income versus spending, June to November 2026" class="chart">${grid}${bars}${labels}</svg>
  <div class="legend"><span><i class="sw" style="background:${GREEN}"></i>Income</span><span><i class="sw" style="background:${AMBER}"></i>Spending</span></div>`;
}

// Horizontal category bars: label, bar scaled to the largest category, amount and share.
export function categoryBars(catSpent, total) {
  const entries = Object.entries(catSpent).sort((a, b) => b[1] - a[1]);
  const max = Math.max(...entries.map((e) => e[1]));
  return entries.map(([cat, amount], i) => {
    const w = Math.max(2, (amount / max) * 100);
    const color = i === 0 ? AMBER : i % 2 === 0 ? GREEN : '#2f7d4f';
    return `<div class="cat-row"><span class="cat-name">${esc(cat)}</span>
      <span class="cat-bar"><i style="width:${w.toFixed(1)}%;background:${color}"></i></span>
      <span class="cat-amt">${fmt0(amount)}</span><span class="cat-pct">${pct((amount / total) * 100)}</span></div>`;
  }).join('');
}

// Category comparison: November vs October, paired bars.
export function comparisonBars(nov, oct) {
  const cats = Object.keys(nov).sort((a, b) => nov[b] - nov[a]);
  const max = Math.max(...cats.map((c) => Math.max(nov[c], oct[c])));
  return cats.map((c) => {
    const nw = Math.max(2, (nov[c] / max) * 100);
    const ow = Math.max(2, (oct[c] / max) * 100);
    const delta = nov[c] - oct[c];
    const dTxt = delta === 0 ? 'same' : (delta > 0 ? '+' : '−') + fmt0(Math.abs(delta)) + ' vs Oct';
    return `<div class="cmp-row"><span class="cat-name">${esc(c)}</span>
      <span class="cmp-bars"><span class="cmp-bar"><i style="width:${nw.toFixed(1)}%;background:${GREEN}"></i><b>${fmt0(nov[c])}</b></span>
      <span class="cmp-bar"><i style="width:${ow.toFixed(1)}%;background:${CREAM_BAR}"></i><b>${fmt0(oct[c])}</b></span></span>
      <span class="cmp-delta">${dTxt}</span></div>`;
  }).join('');
}

// ---------------------------------------------------------------- shared bits

function statCard(label, value, sub) {
  return `<div class="stat"><span class="stat-label">${esc(label)}</span><span class="stat-value">${value}</span><span class="stat-sub">${esc(sub)}</span></div>`;
}

export function goalCard(g) {
  const p = Math.min(100, (g.saved / g.target) * 100);
  const left = Math.max(0, g.target - g.saved);
  const monthsLeft = left <= 0 ? 0 : Math.ceil(left / g.monthly);
  return `<article class="goal-card">
    <div class="goal-head"><h3>${esc(g.name)}</h3><span class="goal-pct">${pct(p)} funded</span></div>
    <p class="goal-note">${esc(g.note)}</p>
    <div class="bar"><i style="width:${p.toFixed(1)}%"></i></div>
    <p class="goal-nums"><strong>${fmt0(g.saved)}</strong> saved of ${fmt0(g.target)} target</p>
    <p class="goal-meta">${fmt0(g.monthly)} / month &middot; ${left <= 0 ? 'Goal reached!' : fmt0(left) + ' to go &middot; about ' + monthsLeft + ' month' + (monthsLeft === 1 ? '' : 's') + ' left'}</p>
    <div class="contribute"><label for="contrib-${esc(g.id)}">Add to this goal</label>
      <span class="contribute-row"><span class="dollar">$</span><input id="contrib-${esc(g.id)}" data-goal="${esc(g.id)}" type="number" min="1" step="1" value="50" inputmode="decimal" aria-label="Contribution amount for ${esc(g.name)}">
      <button type="button" data-action="contribute" data-id="${esc(g.id)}">Contribute</button></span></div>
  </article>`;
}

// ---------------------------------------------------------------- dashboard

export function renderDashboard(ctx) {
  const { income, spending, saved, savingsRate, months, catSpent, budgets, bills } = ctx;
  const onTrack = budgets.filter((b) => b.spent <= b.planned).length;
  const over = budgets.filter((b) => b.spent > b.planned);
  const upcoming = bills.filter((b) => !b.paid).sort((a, b) => a.due.localeCompare(b.due)).slice(0, 4);
  const unpaidTotal = bills.filter((b) => !b.paid).reduce((a, b) => a + b.amount, 0);
  return `
  <section class="page-head"><h1>Good evening, Wijaya family</h1>
    <p>November 2026 at a glance — income, spending and savings, all from one ledger.</p></section>
  <div class="stats">
    ${statCard('Income this month', fmt0(income), '3 sources · salary, teaching, market stall')}
    ${statCard('Spending this month', fmt0(spending), '48 transactions · 8 categories')}
    ${statCard('Saved this month', fmt0(saved), savingsRate + ' savings rate')}
    ${statCard('Projected month-end balance', fmt0(ctx.projectedBalance), 'Opening ' + fmt0(ctx.data.household.openingBalance) + ' + income − spending')}
  </div>
  <div class="grid-2">
    <section class="card"><h2>Cash flow — last 6 months</h2>${cashFlowChart(months)}</section>
    <section class="card"><h2>Where November's money went</h2><div class="cat-list">${categoryBars(catSpent, spending)}</div></section>
  </div>
  <div class="grid-2">
    <section class="card"><h2>Budget health</h2>
      <p class="lead">${onTrack} of ${budgets.length} budgets on track. ${over.length === 0 ? 'Nothing over budget this month.' : 'Over budget: ' + over.map((b) => esc(b.category) + ' +' + fmt0(b.spent - b.planned)).join(', ') + '.'}</p>
      <p class="muted">Planned ${fmt0(budgets.reduce((a, b) => a + b.planned, 0))} across all categories; spent ${fmt0(spending)}.</p>
      <p><a class="btn" href="#/budgets">See all budgets</a></p></section>
    <section class="card"><h2>Upcoming bills</h2>
      <p class="lead">${upcoming.length} unpaid bill${upcoming.length === 1 ? '' : 's'} left, ${fmt0(unpaidTotal)} still to pay in November.</p>
      <ul class="bill-preview">${upcoming.map((b) => `<li><span>${esc(b.name)}</span><span>${shortDate(b.due)} · <strong>${fmt(b.amount)}</strong></span></li>`).join('')}</ul>
      <p><a class="btn" href="#/bills">See all bills</a></p></section>
  </div>`;
}

// ---------------------------------------------------------------- transactions

export function txnRows(txns) {
  if (txns.length === 0) return `<tr><td colspan="5" class="empty">No transactions match. Try a different category or search.</td></tr>`;
  return txns.map((t) => `<tr>
    <td>${niceDate(t.date)}</td>
    <td>${esc(t.merchant)}</td>
    <td><span class="chip">${esc(t.category)}</span></td>
    <td class="amt ${t.kind}">${t.kind === 'income' ? '+' : '−'}${fmt(t.amount)}</td>
    <td><button type="button" class="del" data-action="delete-txn" data-id="${t.id}" aria-label="Delete ${esc(t.merchant)}">Delete</button></td>
  </tr>`).join('');
}

export function renderTransactions(ctx) {
  const { filtered, income, spending, filters } = ctx;
  const opts = ['All categories', ...ctx.data.categories, 'Income'].map((c) =>
    `<option value="${esc(c)}" ${filters.category === c ? 'selected' : ''}>${esc(c)}</option>`).join('');
  return `
  <section class="page-head"><h1>Transactions</h1>
    <p>Every dollar in and out for November 2026 — ${ctx.txns.length} lines in the ledger.</p></section>
  <div class="stats">
    ${statCard('Money in', fmt0(income), ctx.txns.filter((t) => t.kind === 'income').length + ' income lines')}
    ${statCard('Money out', fmt0(spending), ctx.txns.filter((t) => t.kind === 'expense').length + ' expense lines')}
    ${statCard('Net this month', fmt0(income - spending), 'Income minus spending')}
  </div>
  <section class="card"><h2>Add a transaction</h2>
    <form id="add-txn" class="add-form">
      <label>Date <input type="date" name="date" value="2026-11-28" required></label>
      <label>Merchant or description <input type="text" name="merchant" placeholder="e.g. FreshMart Supermarket" maxlength="80" required></label>
      <label>Category <select name="category">${ctx.data.categories.map((c) => `<option>${esc(c)}</option>`).join('')}</select></label>
      <label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
      <label>Type <select name="kind"><option value="expense">Expense</option><option value="income">Income</option></select></label>
      <button type="submit" class="btn primary">Add transaction</button>
    </form>
    <p class="muted" id="add-note">Added lines are saved in this browser and update every total on the site.</p>
  </section>
  <section class="card"><h2>Ledger</h2>
    <div class="filters">
      <label>Category <select id="filter-cat">${opts}</select></label>
      <label>Search <input id="filter-q" type="search" placeholder="Search merchant…" value="${esc(filters.query)}" aria-label="Search transactions"></label>
      <span class="count" id="txn-count">${filtered.length} of ${ctx.txns.length} shown</span>
    </div>
    <div class="table-wrap"><table class="ledger">
      <thead><tr><th>Date</th><th>Merchant</th><th>Category</th><th class="amt">Amount</th><th></th></tr></thead>
      <tbody id="txn-body">${txnRows(filtered)}</tbody>
    </table></div>
  </section>`;
}

// ---------------------------------------------------------------- budgets + goals

export function renderBudgets(ctx) {
  const cards = ctx.budgets.map((b) => {
    const p = Math.min(100, (b.spent / b.planned) * 100);
    const truePct = (b.spent / b.planned) * 100;
    const diff = b.spent - b.planned;
    const badge = diff > 0
      ? `<span class="badge over">Over by ${fmt0(diff)}</span>`
      : diff < 0
        ? `<span class="badge under">Under by ${fmt0(-diff)}</span>`
        : `<span class="badge even">Exactly on plan</span>`;
    const barClass = diff > 0 ? 'bar over' : 'bar';
    return `<article class="budget-card">
      <div class="budget-head"><h3>${esc(b.category)}</h3>${badge}</div>
      <p class="budget-nums"><strong>${fmt0(b.spent)}</strong> spent of ${fmt0(b.planned)} planned</p>
      <div class="${barClass}"><i style="width:${p.toFixed(1)}%"></i></div>
      <p class="muted">${pct(truePct)} of budget used</p>
    </article>`;
  }).join('');
  return `
  <section class="page-head"><h1>Budgets</h1>
    <p>November 2026 plan vs reality — ${ctx.budgets.filter((b) => b.spent <= b.planned).length} of ${ctx.budgets.length} categories on track, planned ${fmt0(ctx.budgets.reduce((a, b) => a + b.planned, 0))}, spent ${fmt0(ctx.spending)}.</p></section>
  <div class="budget-grid">${cards}</div>
  <section class="goals-block"><h2>Savings goals</h2>
    <p class="lead">Four goals, ${fmt0(ctx.goals.reduce((a, g) => a + g.saved, 0))} saved toward ${fmt0(ctx.goals.reduce((a, g) => a + g.target, 0))} in total. Contribute below — the progress moves right away.</p>
    <div class="goal-grid">${ctx.goals.map(goalCard).join('')}</div></section>`;
}

export function renderGoals(ctx) {
  return `
  <section class="page-head"><h1>Savings goals</h1>
    <p>${fmt0(ctx.goals.reduce((a, g) => a + g.saved, 0))} saved toward ${fmt0(ctx.goals.reduce((a, g) => a + g.target, 0))} across four goals. Every contribution updates the progress instantly.</p></section>
  <div class="goal-grid">${ctx.goals.map(goalCard).join('')}</div>`;
}

// ---------------------------------------------------------------- bills

export function renderBills(ctx) {
  const paid = ctx.bills.filter((b) => b.paid);
  const unpaid = ctx.bills.filter((b) => !b.paid);
  const unpaidTotal = unpaid.reduce((a, b) => a + b.amount, 0);
  const rows = [...ctx.bills].sort((a, b) => a.due.localeCompare(b.due)).map((b) => `
    <tr class="${b.paid ? 'paid' : ''}">
      <td>${esc(b.name)}</td>
      <td>${niceDate(b.due)}</td>
      <td class="amt">${fmt(b.amount)}</td>
      <td><span class="pill ${b.paid ? 'paid' : 'due'}">${b.paid ? 'Paid' : 'Unpaid'}</span></td>
      <td><button type="button" class="btn small" data-action="toggle-bill" data-id="${esc(b.id)}">${b.paid ? 'Mark unpaid' : 'Mark paid'}</button></td>
    </tr>`).join('');
  return `
  <section class="page-head"><h1>Bills</h1>
    <p>Recurring bills for November 2026 — tap a bill to change its paid state.</p></section>
  <div class="stats">
    ${statCard('Bills paid', paid.length + ' of ' + ctx.bills.length, fmt0(paid.reduce((a, b) => a + b.amount, 0)) + ' already paid')}
    ${statCard('Still to pay', fmt0(unpaidTotal), unpaid.length + ' bill' + (unpaid.length === 1 ? '' : 's') + ' outstanding')}
    ${statCard('Total bills', fmt0(ctx.bills.reduce((a, b) => a + b.amount, 0)), 'All recurring bills this month')}
  </div>
  <section class="card"><h2>November bills</h2>
    <div class="table-wrap"><table class="ledger">
      <thead><tr><th>Bill</th><th>Due</th><th class="amt">Amount</th><th>Status</th><th></th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div></section>`;
}

// ---------------------------------------------------------------- reports

export function renderReports(ctx) {
  const { months, catSpent } = ctx;
  const nov = months[months.length - 1];
  const oct = months[months.length - 2];
  const topCat = Object.entries(catSpent).sort((a, b) => b[1] - a[1])[0];
  const deltas = Object.keys(catSpent).map((c) => ({ cat: c, d: catSpent[c] - oct.cats[c] }));
  const mover = deltas.sort((a, b) => Math.abs(b.d) - Math.abs(a.d))[0];
  const avgSpend = months.reduce((a, m) => a + m.spending, 0) / months.length;
  const bestMonth = months.slice().sort((a, b) => (b.income - b.spending) - (a.income - a.spending))[0];
  const insights = [
    `Top spending category: ${topCat[0]} at ${fmt0(topCat[1])} — ${pct((topCat[1] / ctx.spending) * 100)} of November spending, mostly the ${fmt0(1100)} rent.`,
    `Biggest month-over-month mover: ${mover.cat} ${mover.d >= 0 ? 'rose' : 'fell'} by ${fmt0(Math.abs(mover.d))} from October (${fmt0(oct.cats[mover.cat])}) to November (${fmt0(catSpent[mover.cat])}).`,
    `Projected month-end balance: ${fmt0(ctx.projectedBalance)} — opening ${fmt0(ctx.data.household.openingBalance)} plus ${fmt0(ctx.income)} income minus ${fmt0(ctx.spending)} spending.`,
    `Best saving month of the last six: ${bestMonth.month}, when the family kept ${fmt0(bestMonth.income - bestMonth.spending)}. Average monthly spending over the period is ${fmt0(avgSpend)}.`,
    `Savings rate is holding at ${ctx.savingsRate} in November, above the family's 30% target — the surplus goes straight to the Emergency Fund and Education Fund.`,
  ];
  return `
  <section class="page-head"><h1>Reports</h1>
    <p>Six months of household money, June to November 2026, computed from the same ledger as every other page.</p></section>
  <div class="stats">
    ${statCard('Average monthly spending', fmt0(avgSpend), 'Jun–Nov 2026')}
    ${statCard('Total saved in 6 months', fmt0(months.reduce((a, m) => a + (m.income - m.spending), 0)), 'Income minus spending, all six months')}
    ${statCard('Best saving month', bestMonth.month, fmt0(bestMonth.income - bestMonth.spending) + ' kept')}
  </div>
  <section class="card"><h2>Monthly trend — income vs spending</h2>${cashFlowChart(months)}</section>
  <section class="card"><h2>Category comparison — November vs October</h2>
    <div class="cmp-list">${comparisonBars(catSpent, oct.cats)}</div>
    <p class="muted">Dark green is November, pale is October.</p></section>
  <section class="card"><h2>What the numbers say</h2>
    <ul class="insights">${insights.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></section>`;
}
