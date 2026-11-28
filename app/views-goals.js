// Goals page: savings goals, add funds, and start a new goal.

import { addGoal, addToGoal } from './store.js';
import { escapeHtml, money, pct } from './format.js';
import { budgetBar } from './views.js';

export function goalsView(state) {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);

  return `<div class="page-head">
  <p class="kicker">Savings goals</p>
  <h1>Saving for what comes next</h1>
  <p>${money(totalSaved)} saved toward ${money(totalTarget)} across ${state.goals.length} goals — ${pct(totalSaved, totalTarget)}% of the way there. Money moves here on payday, before spending starts.</p>
</div>

<div class="grid grid-2">
  ${state.goals.map((g) => `<div class="card">
    <div class="goal-head"><b>${escapeHtml(g.name)}</b><span class="pill">${pct(g.saved, g.target)}%</span></div>
    <p class="sub">${escapeHtml(g.note)}</p>
    ${budgetBar(g.saved, g.target)}
    <p class="hint">${money(g.saved)} of ${money(g.target)} · ${money(g.target - g.saved)} to go</p>
    <form class="add-funds" data-goal="${g.id}">
      <div class="form-row">
        <div class="field"><label for="amt-${g.id}">Add funds ($)</label><input id="amt-${g.id}" type="number" min="1" step="1" placeholder="25" required></div>
        <div class="field"><label>&nbsp;</label><button type="submit">Add to goal</button></div>
      </div>
    </form>
  </div>`).join('')}
</div>

<div class="grid grid-main" style="margin-top:16px">
  <div class="card">
    <h2>Start a new goal</h2>
    <p class="sub">Name it, set the target, and it joins the list with $0 saved.</p>
    <form id="add-goal">
      <div class="field"><label for="goal-name">Goal name</label><input id="goal-name" required maxlength="80" placeholder="e.g. Christmas presents"></div>
      <div class="form-row">
        <div class="field"><label for="goal-target">Target ($)</label><input id="goal-target" type="number" min="1" step="1" required placeholder="400"></div>
        <div class="field"><label for="goal-note">Why this goal? (optional)</label><input id="goal-note" maxlength="120" placeholder="What is it for?"></div>
      </div>
      <button type="submit">Create goal</button>
      <p class="hint" id="goal-msg"></p>
    </form>
  </div>
  <div class="card">
    <h2>How the household saves</h2>
    <p class="sub">Pay-yourself-first, on the 1st and the 15th.</p>
    <p>On each payday, $295 moves out before anything is spent: $175 to the emergency fund and $120 to the holiday. That is why the emergency fund passed $3,000 in November — eleven months of never missing a transfer.</p>
    <p>The rule for windfalls is written on the fridge: half to the emergency fund, a quarter to the holiday, a quarter to something fun now. The $60 birthday money from Jon's mum went $30 / $15 / $15.</p>
    <p><a href="#/tips">Read the savings guides →</a></p>
  </div>
</div>`;
}

export function bindGoals(state, rerender) {
  document.querySelectorAll('.add-funds').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const amount = Number(form.querySelector('input').value);
      if (Number.isFinite(amount) && amount > 0) {
        addToGoal(state, form.dataset.goal, amount);
        rerender();
      }
    });
  });
  const form = document.getElementById('add-goal');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('goal-name').value.trim();
      const target = Number(document.getElementById('goal-target').value);
      if (!name || !target) return;
      addGoal(state, { name, target, note: document.getElementById('goal-note').value.trim() || 'A new goal for the household.' });
      const msg = document.getElementById('goal-msg');
      if (msg) msg.textContent = `Created “${name}” with a $${target.toLocaleString()} target.`;
      rerender();
    });
  }
}
