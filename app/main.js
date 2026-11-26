// HomeLedger — router, state and wiring. No network, no build step.
// State that the user changes (added/deleted transactions, bill toggles,
// goal contributions) persists in localStorage under one key.

import { DATA } from './data.js';
import * as V from './views.js';

const KEY = 'homeledger-v1';
const NAV = [
  ['/', 'Dashboard'],
  ['/transactions', 'Transactions'],
  ['/budgets', 'Budgets'],
  ['/goals', 'Goals'],
  ['/bills', 'Bills'],
  ['/reports', 'Reports'],
];

const r2 = (n) => Math.round(n * 100) / 100;

// ---- persisted state -------------------------------------------------------

function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { added: [], deleted: [], bills: {}, goals: {} };
    const s = JSON.parse(raw);
    return {
      added: Array.isArray(s.added) ? s.added : [],
      deleted: Array.isArray(s.deleted) ? s.deleted : [],
      bills: s.bills && typeof s.bills === 'object' ? s.bills : {},
      goals: s.goals && typeof s.goals === 'object' ? s.goals : {},
    };
  } catch {
    return { added: [], deleted: [], bills: {}, goals: {} };
  }
}

function saveState() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage full or unavailable: the page still works for this visit.
  }
}

const state = loadState();

// ---- computed context ------------------------------------------------------

function compute() {
  const deleted = new Set(state.deleted);
  const txns = [...DATA.transactions.filter((t) => !deleted.has(t.id)), ...state.added]
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.id - a.id));
  const income = r2(txns.filter((t) => t.kind === 'income').reduce((a, t) => a + t.amount, 0));
  const spending = r2(txns.filter((t) => t.kind === 'expense').reduce((a, t) => a + t.amount, 0));
  const saved = r2(income - spending);
  const catSpent = {};
  for (const c of DATA.categories) catSpent[c] = 0;
  for (const t of txns) {
    if (t.kind === 'expense' && Object.hasOwn(catSpent, t.category)) catSpent[t.category] = r2(catSpent[t.category] + t.amount);
  }
  const budgets = DATA.budgets.map((b) => ({ ...b, spent: catSpent[b.category] ?? 0 }));
  const goals = DATA.goals.map((g) => ({
    ...g,
    saved: state.goals[g.id] !== undefined ? state.goals[g.id] : g.saved,
  }));
  const bills = DATA.bills.map((b) => ({
    ...b,
    paid: state.bills[b.id] !== undefined ? state.bills[b.id] : b.paid,
  }));
  const novCats = { ...catSpent };
  const months = [...DATA.months.map((m) => ({
    month: m.month,
    income: m.income,
    spending: r2(Object.values(m.cats).reduce((a, v) => a + v, 0)),
    cats: m.cats,
  })), { month: 'Nov 2026', income, spending, cats: novCats }];
  const savingsRate = income > 0 ? V.pct((saved / income) * 100) : '0.0%';
  const projectedBalance = r2(DATA.household.openingBalance + income - spending);
  const filtered = txns.filter((t) => {
    if (filters.category !== 'All categories' && t.category !== filters.category) return false;
    if (filters.query && !t.merchant.toLowerCase().includes(filters.query)) return false;
    return true;
  });
  return {
    data: DATA, txns, income, spending, saved, savingsRate, projectedBalance,
    catSpent, budgets, goals, bills, months, filtered, filters,
  };
}

const filters = { category: 'All categories', query: '' };

// ---- rendering -------------------------------------------------------------

const view = document.getElementById('view');
const nav = document.getElementById('nav');

function route() {
  const hash = location.hash.replace(/^#/, '') || '/';
  return NAV.some(([p]) => p === hash) ? hash : '/';
}

function render() {
  const path = route();
  nav.innerHTML = NAV.map(([p, label]) =>
    `<a href="#${p}" class="${p === path ? 'active' : ''}" ${p === path ? 'aria-current="page"' : ''}>${label}</a>`).join('');
  const ctx = compute();
  let html = '';
  if (path === '/transactions') html = V.renderTransactions(ctx);
  else if (path === '/budgets') html = V.renderBudgets(ctx);
  else if (path === '/goals') html = V.renderGoals(ctx);
  else if (path === '/bills') html = V.renderBills(ctx);
  else if (path === '/reports') html = V.renderReports(ctx);
  else html = V.renderDashboard(ctx);
  view.innerHTML = html;
  document.title = 'HomeLedger — ' + (NAV.find(([p]) => p === path)?.[1] ?? 'Dashboard') + ' · Wijaya Family Budget';
}

function updateTxnList() {
  const ctx = compute();
  const body = document.getElementById('txn-body');
  const count = document.getElementById('txn-count');
  if (!body || !count) return;
  body.innerHTML = V.txnRows(ctx.filtered);
  count.textContent = `${ctx.filtered.length} of ${ctx.txns.length} shown`;
}

// ---- actions ---------------------------------------------------------------

view.addEventListener('submit', (e) => {
  if (e.target.id !== 'add-txn') return;
  e.preventDefault();
  const form = e.target;
  const date = form.date.value || '2026-11-28';
  const merchant = form.merchant.value.trim();
  const category = form.category.value;
  const amount = Number(form.amount.value);
  const kind = form.kind.value;
  const note = document.getElementById('add-note');
  if (!merchant || !(amount > 0)) {
    if (note) note.textContent = 'Please enter a merchant and an amount above zero.';
    return;
  }
  const nextId = Math.max(0, ...state.added.map((t) => t.id), ...DATA.transactions.map((t) => t.id)) + 1;
  state.added.push({ id: nextId, date, merchant, category: kind === 'income' ? 'Income' : category, amount: r2(amount), kind });
  saveState();
  render();
  const after = document.getElementById('add-note');
  if (after) after.textContent = `Added “${merchant}” — ${kind === 'income' ? '+' : '−'}${V.fmt(amount)}. Totals updated everywhere.`;
});

view.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;
  if (action === 'delete-txn') {
    const id = Number(btn.dataset.id);
    const base = DATA.transactions.some((t) => t.id === id);
    if (base) {
      if (!state.deleted.includes(id)) state.deleted.push(id);
    } else {
      state.added = state.added.filter((t) => t.id !== id);
    }
    saveState();
    render();
  } else if (action === 'toggle-bill') {
    const id = btn.dataset.id;
    const bill = DATA.bills.find((b) => b.id === id);
    if (!bill) return;
    const current = state.bills[id] !== undefined ? state.bills[id] : bill.paid;
    state.bills[id] = !current;
    saveState();
    render();
  } else if (action === 'contribute') {
    const id = btn.dataset.id;
    const input = document.querySelector(`input[data-goal="${id}"]`);
    const amount = input ? Number(input.value) : 0;
    const goal = DATA.goals.find((g) => g.id === id);
    if (!goal || !(amount > 0)) return;
    const current = state.goals[id] !== undefined ? state.goals[id] : goal.saved;
    state.goals[id] = r2(Math.min(goal.target, current + amount));
    saveState();
    render();
  }
});

view.addEventListener('input', (e) => {
  if (e.target.id === 'filter-q') {
    filters.query = e.target.value.trim().toLowerCase();
    updateTxnList();
  }
});

view.addEventListener('change', (e) => {
  if (e.target.id === 'filter-cat') {
    filters.category = e.target.value;
    updateTxnList();
  }
});

window.addEventListener('hashchange', render);
render();
