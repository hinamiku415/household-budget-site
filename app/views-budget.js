// Budget page: one editable budget per category, plus the 50/30/20 split.

import { CATEGORIES, HOUSEHOLD } from './data.js';
import { budgetTotal, setBudget, spentByCategory } from './store.js';
import { escapeHtml, money, pct } from './format.js';
import { budgetBar } from './views.js';

export function budgetView(state) {
  const spent = spentByCategory(state);
  const totalBudget = budgetTotal(state);
  const totalSpent = CATEGORIES.reduce((s, c) => s + spent[c.id], 0);
  const needs = ['housing', 'groceries', 'utilities', 'transport', 'health'];
  const wants = ['dining', 'fun'];
  const sumGroup = (ids) => ids.reduce((s, id) => s + (state.budgets[id] ?? 0), 0);
  const needsAmt = sumGroup(needs);
  const wantsAmt = sumGroup(wants);
  const kidsAmt = state.budgets.kids ?? 0;
  const savedAmt = HOUSEHOLD.income - totalBudget;

  return `<div class="page-head">
  <p class="kicker">Budget · November 2026</p>
  <h1>The November plan: ${money(totalBudget)}</h1>
  <p>Planned spending is ${money(totalBudget)} of ${money(HOUSEHOLD.income)} coming in, leaving ${money(savedAmt)} for savings and goals. Change any budget below — the totals update at once.</p>
</div>

<div class="grid grid-3">
  <div class="card stat"><span class="label">Planned</span><span class="value">${money(totalBudget)}</span><span class="note">${pct(totalBudget, HOUSEHOLD.income)}% of income</span></div>
  <div class="card stat"><span class="label">Spent so far</span><span class="value">${money(totalSpent)}</span><span class="note">${pct(totalSpent, totalBudget)}% of the plan</span></div>
  <div class="card stat ${totalBudget - totalSpent >= 0 ? 'good' : 'warn'}"><span class="label">Still in the plan</span><span class="value">${money(totalBudget - totalSpent)}</span><span class="note">To last until Nov 30</span></div>
</div>

<div class="grid grid-main" style="margin-top:16px">
  <div class="card">
    <h2>Category budgets</h2>
    <p class="sub">Type a new amount and press Enter — the bar and the totals above move with it.</p>
    ${CATEGORIES.map((c) => {
      const b = state.budgets[c.id] ?? c.budget;
      const s = spent[c.id];
      return `<div class="budget-row">
      <div class="bar-row"><b><span class="dot" style="background:${c.color}"></span>${escapeHtml(c.name)}</b>
      <span><label style="display:inline; font-weight:400">Budget $ <input type="number" min="0" step="5" value="${b}" data-budget="${c.id}" style="width:92px; padding:4px 8px" aria-label="${escapeHtml(c.name)} budget"></label></span></div>
      ${budgetBar(s, b)}
    </div>`;
    }).join('')}
  </div>

  <div>
    <div class="card">
      <h2>The 50/30/20 check</h2>
      <p class="sub">Needs, wants and savings as a share of ${money(HOUSEHOLD.income)} take-home pay.</p>
      <div class="split-bar" role="img" aria-label="Needs ${pct(needsAmt, HOUSEHOLD.income)} percent, wants ${pct(wantsAmt + kidsAmt, HOUSEHOLD.income)} percent, savings ${pct(savedAmt, HOUSEHOLD.income)} percent">
        <span style="width:${pct(needsAmt, HOUSEHOLD.income)}%; background:#1e4d3b"></span>
        <span style="width:${pct(wantsAmt + kidsAmt, HOUSEHOLD.income)}%; background:#d9930d"></span>
        <span style="width:${pct(savedAmt, HOUSEHOLD.income)}%; background:#2a7f6f"></span>
      </div>
      <div class="split-legend">
        <span><span class="dot" style="background:#1e4d3b"></span>Needs ${money(needsAmt)} · ${pct(needsAmt, HOUSEHOLD.income)}%</span>
        <span><span class="dot" style="background:#d9930d"></span>Wants + kids ${money(wantsAmt + kidsAmt)} · ${pct(wantsAmt + kidsAmt, HOUSEHOLD.income)}%</span>
        <span><span class="dot" style="background:#2a7f6f"></span>Savings ${money(savedAmt)} · ${pct(savedAmt, HOUSEHOLD.income)}%</span>
      </div>
      <p style="margin-top:12px">Needs sit at ${pct(needsAmt, HOUSEHOLD.income)}% — just inside the 50% guide, though rent alone is a quarter of take-home pay. Savings at ${pct(savedAmt, HOUSEHOLD.income)}% beats the 20% guide. The fix the household chose: keep dining out at ${money(state.budgets.dining ?? 220)} and put every spare dollar into the emergency fund.</p>
      <p><a href="#/planner">Try the planner →</a></p>
    </div>
    <div class="card" style="margin-top:16px">
      <h2>How the plan is holding up</h2>
      <p class="sub">Compared with the last three months.</p>
      <p>Dining out is the win: ${money(spent.dining)} spent of ${money(state.budgets.dining ?? 220)} planned, after four weeks of cooking at home on weeknights. Groceries ran ${money(spent.groceries - (state.budgets.groceries ?? 720))} over plan because of the Thanksgiving shop — December's plan already allows for it.</p>
      <p>Transport is ${money((state.budgets.transport ?? 380) - spent.transport)} under plan because Jon carpooled twice a week.</p>
    </div>
  </div>
</div>`;
}

export function bindBudget(state, rerender) {
  document.querySelectorAll('[data-budget]').forEach((input) => {
    input.addEventListener('change', () => {
      const v = Number(input.value);
      if (Number.isFinite(v) && v >= 0) {
        setBudget(state, input.dataset.budget, v);
        rerender();
      }
    });
  });
}
