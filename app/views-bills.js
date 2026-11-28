// Bills page: the month's bill calendar, mark paid, and add a bill.

import { addBill, toggleBillPaid } from './store.js';
import { escapeHtml, money } from './format.js';

export function billsView(state) {
  const sorted = [...state.bills].sort((a, b) => a.dueDay - b.dueDay);
  const unpaid = sorted.filter((b) => !b.paid);
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  const paidTotal = sorted.filter((b) => b.paid).reduce((s, b) => s + b.amount, 0);

  return `<div class="page-head">
  <p class="kicker">Bills · November 2026</p>
  <h1>Nothing due gets missed</h1>
  <p>${unpaid.length} bills still to pay, totalling ${money(unpaidTotal)}. ${money(paidTotal)} already paid this month. Tap “Mark paid” as each one clears.</p>
</div>

${unpaid.length > 0 ? `<div class="notice"><b>Next up:</b> ${escapeHtml(unpaid[0].name)} — ${money(unpaid[0].amount)} due Nov ${unpaid[0].dueDay}. ${unpaid[0].autopay ? 'Autopay is on, so it should clear itself.' : 'Pay it by hand before the due date.'}</div>` : '<div class="notice ok"><b>All bills paid for November.</b> December’s list opens on the 1st.</div>'}

<div class="grid grid-main">
  <div class="card">
    <h2>November bill calendar</h2>
    <p class="sub">In due-date order. Autopay bills clear themselves; the rest need a tap.</p>
    <div class="table-wrap"><table>
      <thead><tr><th>Due</th><th>Bill</th><th class="num">Amount</th><th>Status</th><th></th></tr></thead>
      <tbody>
      ${sorted.map((b) => `<tr>
        <td><b>Nov ${b.dueDay}</b></td>
        <td>${escapeHtml(b.name)}${b.autopay ? '<br><span class="hint">Autopay on</span>' : ''}</td>
        <td class="num"><b>${money(b.amount)}</b></td>
        <td>${b.paid ? '<span class="pill paid">Paid</span>' : (b.dueDay <= 26 ? '<span class="pill due">Due now</span>' : '<span class="pill">Upcoming</span>')}</td>
        <td><button class="btn-small ${b.paid ? 'btn-secondary' : ''}" data-bill="${b.id}">${b.paid ? 'Undo' : 'Mark paid'}</button></td>
      </tr>`).join('')}
      <tr class="total"><td></td><td>Total for the month</td><td class="num">${money(paidTotal + unpaidTotal)}</td><td></td><td></td></tr>
      </tbody>
    </table></div>
  </div>

  <div class="card">
    <h2>Add a bill</h2>
    <p class="sub">A new regular bill joins the calendar and the dashboard count.</p>
    <form id="add-bill">
      <div class="field"><label for="bill-name">Bill name</label><input id="bill-name" required maxlength="80" placeholder="e.g. Car insurance"></div>
      <div class="form-row">
        <div class="field"><label for="bill-amount">Amount ($)</label><input id="bill-amount" type="number" min="0.01" step="0.01" required placeholder="148.00"></div>
        <div class="field"><label for="bill-day">Due day of month</label><input id="bill-day" type="number" min="1" max="31" required value="15"></div>
      </div>
      <div class="field"><label for="bill-cat">Category</label>
        <select id="bill-cat">
          <option value="housing">Housing</option><option value="utilities">Utilities</option>
          <option value="transport">Transport</option><option value="kids">Kids &amp; school</option>
          <option value="health">Health</option><option value="fun">Fun &amp; treats</option>
          <option value="groceries">Groceries</option><option value="dining">Dining out</option>
        </select></div>
      <button type="submit">Add bill</button>
      <p class="hint" id="bill-msg"></p>
    </form>
    <h3 style="margin-top:20px">Autopay, in short</h3>
    <p>Five of the eight bills are on autopay, covering ${money(sorted.filter((b) => b.autopay).reduce((s, b) => s + b.amount, 0))} of the month's ${money(paidTotal + unpaidTotal)}. The three paid by hand — water, soccer club and the gym — are the ones the household checks each month, because their amounts change.</p>
  </div>
</div>`;
}

export function bindBills(state, rerender) {
  document.querySelectorAll('[data-bill]').forEach((btn) => {
    btn.addEventListener('click', () => { toggleBillPaid(state, btn.dataset.bill); rerender(); });
  });
  const form = document.getElementById('add-bill');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('bill-name').value.trim();
      const amount = Number(document.getElementById('bill-amount').value);
      const dueDay = Math.min(31, Math.max(1, Number(document.getElementById('bill-day').value) || 15));
      if (!name || !amount) return;
      addBill(state, { name, amount, dueDay, category: document.getElementById('bill-cat').value });
      const msg = document.getElementById('bill-msg');
      if (msg) msg.textContent = `Added “${name}” — $${amount.toFixed(2)} due on the ${dueDay}th.`;
      rerender();
    });
  }
}
