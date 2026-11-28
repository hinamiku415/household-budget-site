// Transactions page: filter, search, add and delete. Every control works on the live ledger.

import { CATEGORIES } from './data.js';
import { addTransaction, categoryById, deleteTransaction } from './store.js';
import { escapeHtml, moneyShort, prettyDate } from './format.js';

let filterCategory = 'all';
let filterText = '';

export function transactionsView(state) {
  const shown = state.transactions
    .filter((t) => (filterCategory === 'all' ? true : t.category === filterCategory))
    .filter((t) => {
      const q = filterText.trim().toLowerCase();
      if (!q) return true;
      return `${t.payee} ${t.note || ''} ${categoryById(t.category).name}`.toLowerCase().includes(q);
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  const out = shown.filter((t) => t.amount < 0).reduce((s, t) => s + -t.amount, 0);
  const inc = shown.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);

  return `<div class="page-head">
  <p class="kicker">Transactions · November 2026</p>
  <h1>Every dollar, in and out</h1>
  <p>Showing ${shown.length} of ${state.transactions.length} transactions. Out: $${out.toLocaleString('en-US', { minimumFractionDigits: 2 })} · In: $${inc.toLocaleString('en-US', { minimumFractionDigits: 2 })}.</p>
</div>

<div class="grid grid-main">
  <div class="card">
    <div class="card-head"><h2>Transactions</h2><span class="pill">${shown.length} shown</span></div>
    <div class="form-row" style="margin:12px 0 6px">
      <div class="field"><label for="f-cat">Category</label>
        <select id="f-cat">
          <option value="all">All categories</option>
          <option value="income" ${filterCategory === 'income' ? 'selected' : ''}>Income</option>
          ${CATEGORIES.map((c) => `<option value="${c.id}" ${filterCategory === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}
        </select></div>
      <div class="field"><label for="f-text">Search payee or note</label>
        <input id="f-text" type="search" placeholder="e.g. grocer" value="${escapeHtml(filterText)}"></div>
    </div>
    <div class="table-wrap"><table>
      <thead><tr><th>Date</th><th>Payee</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>
      ${shown.map((t) => `<tr>
        <td>${prettyDate(t.date)}</td>
        <td><b>${escapeHtml(t.payee)}</b>${t.note ? `<br><span class="hint">${escapeHtml(t.note)}</span>` : ''}</td>
        <td>${escapeHtml(t.amount > 0 ? 'Income' : categoryById(t.category).name)}</td>
        <td class="num"><b>${t.amount > 0 ? '+' : '−'}$${Math.abs(t.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}</b></td>
        <td><button class="btn-danger" data-delete="${t.id}">Delete</button></td>
      </tr>`).join('') || '<tr><td colspan="5" class="empty">Nothing matches those filters.</td></tr>'}
      </tbody>
    </table></div>
  </div>

  <div class="card">
    <h2>Add a transaction</h2>
    <p class="sub">It lands in the ledger at once, and the dashboard, budget and totals update with it.</p>
    <form id="add-tx">
      <div class="field"><label for="tx-payee">Payee</label><input id="tx-payee" required maxlength="80" placeholder="e.g. Green Grocer Market"></div>
      <div class="form-row">
        <div class="field"><label for="tx-amount">Amount ($)</label><input id="tx-amount" type="number" min="0.01" step="0.01" required placeholder="42.50"></div>
        <div class="field"><label for="tx-date">Date</label><input id="tx-date" type="date" value="2026-11-27" required></div>
      </div>
      <div class="form-row">
        <div class="field"><label for="tx-kind">Money in or out?</label>
          <select id="tx-kind"><option value="out">Money out (spending)</option><option value="in">Money in (income)</option></select></div>
        <div class="field"><label for="tx-cat">Category</label>
          <select id="tx-cat">${CATEGORIES.map((c) => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join('')}</select></div>
      </div>
      <div class="field"><label for="tx-note">Note (optional)</label><input id="tx-note" maxlength="120" placeholder="What was it for?"></div>
      <button type="submit">Add to the ledger</button>
      <p class="hint" id="tx-msg"></p>
    </form>
    <h3 style="margin-top:20px">Spending by category</h3>
    ${CATEGORIES.map((c) => {
      const s = state.transactions.filter((t) => t.category === c.id && t.amount < 0).reduce((a, t) => a + -t.amount, 0);
      return `<div class="bar-row"><span><span class="dot" style="background:${c.color}"></span>${escapeHtml(c.name)}</span><b>${moneyShort(s)}</b></div>`;
    }).join('')}
    <p style="margin-top:16px"><button class="btn-ghost" id="reset-ledger">Reset the ledger to the November seed data</button></p>
  </div>
</div>`;
}

export function bindTransactions(state, rerender) {
  const cat = document.getElementById('f-cat');
  const text = document.getElementById('f-text');
  if (cat) cat.addEventListener('change', () => { filterCategory = cat.value; rerender(); });
  if (text) text.addEventListener('input', () => { filterText = text.value; rerender(); const el = document.getElementById('f-text'); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } });
  document.querySelectorAll('[data-delete]').forEach((btn) => {
    btn.addEventListener('click', () => { deleteTransaction(state, btn.dataset.delete); rerender(); });
  });
  const form = document.getElementById('add-tx');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const amount = Math.abs(Number(document.getElementById('tx-amount').value));
      const kind = document.getElementById('tx-kind').value;
      const payee = document.getElementById('tx-payee').value.trim();
      const date = document.getElementById('tx-date').value || '2026-11-27';
      if (!payee || !amount) return;
      addTransaction(state, {
        date,
        payee,
        category: kind === 'in' ? 'income' : document.getElementById('tx-cat').value,
        amount: kind === 'in' ? amount : -amount,
        note: document.getElementById('tx-note').value.trim(),
      });
      const msg = document.getElementById('tx-msg');
      if (msg) msg.textContent = `Added “${payee}” — ${kind === 'in' ? '+' : '−'}$${amount.toFixed(2)}.`;
      rerender();
    });
  }
  const reset = document.getElementById('reset-ledger');
  if (reset) reset.addEventListener('click', () => { window.__resetLedger(); rerender(); });
}
