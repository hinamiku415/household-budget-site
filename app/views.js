// Dashboard view and the small shared pieces every page uses.

import { CATEGORIES, HOUSEHOLD, MONTH } from './data.js';
import { categoryById, budgetTotal, monthTotals, spentByCategory } from './store.js';
import { escapeHtml, money, moneyShort, pct, shortDate } from './format.js';
import { donutChart } from './charts.js';

export function budgetBar(spent, budget) {
  const share = budget ? Math.min(100, Math.round((spent / budget) * 100)) : 0;
  const over = spent > budget;
  const cls = over ? 'over' : share >= 85 ? 'amber' : '';
  const left = budget - spent;
  return `<div class="bar"><span class="${cls}" style="width:${share}%"></span></div>
  <div class="bar-row"><span>${money(spent)} of ${money(budget)} · ${share}%</span>
  <span class="${over ? 'over-text' : ''}">${over ? `${money(-left)} over` : `${money(left)} left`}</span></div>`;
}

export function txRow(t) {
  const cat = categoryById(t.category);
  const isIncome = t.amount > 0;
  return `<li>
  <div><span class="tx-payee">${escapeHtml(t.payee)}</span>
  <div class="tx-meta">${shortDate(t.date)} · ${escapeHtml(isIncome ? 'Income' : cat.name)}${t.note ? ` · ${escapeHtml(t.note)}` : ''}</div></div>
  <div class="tx-amount ${isIncome ? 'in' : 'out'}">${isIncome ? '+' : '−'}${moneyShort(Math.abs(t.amount))}</div>
</li>`;
}

export function dashboard(state) {
  const totals = monthTotals(state);
  const spent = spentByCategory(state);
  const slices = CATEGORIES.map((c) => ({ label: c.name, value: Math.round(spent[c.id]), color: c.color }));
  const recent = [...state.transactions].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 6);
  const upcoming = state.bills.filter((b) => !b.paid).sort((a, b) => a.dueDay - b.dueDay).slice(0, 4);
  const topGoal = [...state.goals].sort((a, b) => b.saved / b.target - a.saved / a.target)[0];
  const daysLeft = 30 - 26;
  const planLeft = budgetTotal(state) - totals.spent;
  const daily = planLeft > 0 ? planLeft / daysLeft : 0;

  return `<div class="page-head">
  <p class="kicker">Dashboard · ${escapeHtml(MONTH)}</p>
  <h1>Good evening, ${escapeHtml(HOUSEHOLD.name)}</h1>
  <p>${escapeHtml(HOUSEHOLD.members)}. November is ${daysLeft} days from done, and the ledger is up to date through the 26th.</p>
</div>

<div class="grid grid-3">
  <div class="card stat"><span class="label">Money in</span><span class="value">${money(totals.income)}</span><span class="note">All four paychecks are in</span></div>
  <div class="card stat"><span class="label">Spent so far</span><span class="value">${money(totals.spent)}</span><span class="note">Across ${state.transactions.filter((t) => t.amount < 0).length} purchases</span></div>
  <div class="card stat ${totals.left >= 0 ? 'good' : 'warn'}"><span class="label">Left over</span><span class="value">${money(totals.left)}</span><span class="note">${money(planLeft)} still inside the spending plan · ${money(daily)} a day for the last ${daysLeft} days</span></div>
</div>

<div class="grid grid-main" style="margin-top:16px">
  <div class="card">
    <div class="card-head"><h2>Where the money went</h2><a href="#/budget">Full budget →</a></div>
    <p class="sub">Spending by category, November 1–26.</p>
    <div class="donut-wrap">
      ${donutChart(slices, totals.spent)}
      <ul class="legend" style="flex:1; min-width:200px">
        ${slices.map((s) => `<li><span><span class="dot" style="background:${s.color}"></span>${escapeHtml(s.label)}</span><b>${money(s.value)}</b></li>`).join('')}
      </ul>
    </div>
  </div>
  <div class="card">
    <div class="card-head"><h2>Bills still due</h2><a href="#/bills">All bills →</a></div>
    <p class="sub">${state.bills.filter((b) => !b.paid).length} bills left this month, totalling ${money(state.bills.filter((b) => !b.paid).reduce((s, b) => s + b.amount, 0))}.</p>
    <ul class="tx-list">
      ${upcoming.map((b) => `<li><div><span class="tx-payee">${escapeHtml(b.name)}</span><div class="tx-meta">Due Nov ${b.dueDay}${b.autopay ? ' · autopay on' : ''}</div></div><div class="tx-amount out">${moneyShort(b.amount)}</div></li>`).join('') || '<li class="empty">Everything is paid. Nice work.</li>'}
    </ul>
    <div style="margin-top:14px">
      <h3>Closest goal: ${escapeHtml(topGoal.name)}</h3>
      ${budgetBar(topGoal.saved, topGoal.target)}
      <p class="hint">${money(topGoal.saved)} saved of ${money(topGoal.target)} — ${pct(topGoal.saved, topGoal.target)}% there.</p>
      <p><a class="btn btn-secondary btn-small" href="#/goals">Add to a goal →</a></p>
    </div>
  </div>
</div>

<div class="grid grid-2" style="margin-top:16px">
  <div class="card">
    <div class="card-head"><h2>Budget watch</h2><a href="#/budget">Adjust budgets →</a></div>
    <p class="sub">Categories closest to their limit.</p>
    ${CATEGORIES.map((c) => ({ c, spent: spent[c.id], budget: state.budgets[c.id] ?? c.budget }))
      .sort((a, b) => b.spent / b.budget - a.spent / a.budget)
      .slice(0, 3)
      .map(({ c, spent: s, budget: b }) => `<div class="budget-row"><div class="bar-row"><b>${escapeHtml(c.name)}</b><span>${pct(s, b)}%</span></div>${budgetBar(s, b)}</div>`).join('')}
  </div>
  <div class="card">
    <div class="card-head"><h2>Recent spending</h2><a href="#/transactions">All transactions →</a></div>
    <p class="sub">The latest money in and out.</p>
    <ul class="tx-list">${recent.map(txRow).join('')}</ul>
  </div>
</div>

<div class="callout" style="margin-top:16px">
  <h2>This month in one line</h2>
  <p class="big">${money(totals.left)} left · ${money(totals.spent)} spent · on track</p>
  <p>Dining out is $116 under plan and the emergency fund just passed $3,000. If nothing changes, the household ends November with about ${money(totals.left - 210.99)} after the last three bills.</p>
  <p><a class="btn btn-secondary" href="#/planner">Plan next month →</a></p>
</div>`;
}

export function missing() {
  return `<div class="page-head"><h1>That page isn't in the ledger</h1>
  <p>There is nothing at this address. Start from the <a href="#/">dashboard</a> or try the <a href="#/budget">budget</a>, <a href="#/bills">bills</a> or <a href="#/goals">goals</a>.</p></div>`;
}
