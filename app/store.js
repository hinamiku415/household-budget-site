// The household's budget state: seed data on first visit, saved edits in localStorage.
// Nothing is sent anywhere — the ledger lives only in this browser.

import { CATEGORIES, SEED_BILLS, SEED_GOALS, SEED_TRANSACTIONS } from './data.js';

const KEY = 'hearth-ledger-v1';

function seed() {
  return {
    transactions: SEED_TRANSACTIONS.map((t) => ({ ...t })),
    bills: SEED_BILLS.map((b) => ({ ...b })),
    goals: SEED_GOALS.map((g) => ({ ...g })),
    budgets: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget])),
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seed();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.transactions) || !Array.isArray(parsed.bills)) return seed();
    return parsed;
  } catch {
    return seed();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage full or unavailable: the page still works for this visit.
  }
}

export function resetState() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // Nothing to clear.
  }
  return seed();
}

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || { id, name: 'Other', color: '#6b756e' };
}

export function spentByCategory(state) {
  const spent = {};
  for (const c of CATEGORIES) spent[c.id] = 0;
  for (const t of state.transactions) {
    if (t.amount < 0 && spent[t.category] !== undefined) spent[t.category] += -t.amount;
  }
  return spent;
}

export function monthTotals(state) {
  let income = 0;
  let spent = 0;
  for (const t of state.transactions) {
    if (t.amount > 0) income += t.amount;
    else spent += -t.amount;
  }
  return { income, spent, left: income - spent };
}

export function budgetTotal(state) {
  return CATEGORIES.reduce((sum, c) => sum + (state.budgets[c.id] ?? c.budget), 0);
}

export function addTransaction(state, tx) {
  const id = `u${Date.now().toString(36)}${Math.floor(Math.random() * 1000)}`;
  state.transactions.push({ id, ...tx });
  state.transactions.sort((a, b) => (a.date < b.date ? 1 : -1));
  saveState(state);
  return id;
}

export function deleteTransaction(state, id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
  saveState(state);
}

export function setBudget(state, categoryId, amount) {
  state.budgets[categoryId] = Math.max(0, Math.round(amount));
  saveState(state);
}

export function toggleBillPaid(state, id) {
  const bill = state.bills.find((b) => b.id === id);
  if (bill) bill.paid = !bill.paid;
  saveState(state);
}

export function addBill(state, bill) {
  const id = `b${Date.now().toString(36)}`;
  state.bills.push({ id, paid: false, autopay: false, ...bill });
  state.bills.sort((a, b) => a.dueDay - b.dueDay);
  saveState(state);
}

export function addToGoal(state, id, amount) {
  const goal = state.goals.find((g) => g.id === id);
  if (!goal) return;
  goal.saved = Math.min(goal.target, Math.max(0, goal.saved + amount));
  saveState(state);
}

export function addGoal(state, goal) {
  const id = `g${Date.now().toString(36)}`;
  state.goals.push({ id, saved: 0, ...goal });
  saveState(state);
}
