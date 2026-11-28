// Planner page: the 50/30/20 planner and the subscription audit.

import { HOUSEHOLD, SUBSCRIPTIONS } from './data.js';
import { escapeHtml, money, pct } from './format.js';

let pay = HOUSEHOLD.income;
let needsPct = 50;
let wantsPct = 30;

export function plannerView() {
  const savingsPct = Math.max(0, 100 - needsPct - wantsPct);
  const needsAmt = (pay * needsPct) / 100;
  const wantsAmt = (pay * wantsPct) / 100;
  const savingsAmt = (pay * savingsPct) / 100;

  return `<div class="page-head">
  <p class="kicker">Planner · 50/30/20</p>
  <h1>Plan next month before it starts</h1>
  <p>Drag the sliders. Needs cover rent, bills, groceries, transport and health; wants cover dining out, fun and treats; the rest is savings. The classic split is 50 / 30 / 20.</p>
</div>

<div class="grid grid-main">
  <div class="card">
    <h2>Your split</h2>
    <div class="field"><label for="pay-input">Monthly take-home pay ($)</label>
      <input id="pay-input" type="number" min="500" step="50" value="${pay}"></div>
    <div class="slider-row"><label for="needs-range">Needs</label>
      <input id="needs-range" type="range" min="30" max="70" value="${needsPct}">
      <output id="needs-out">${needsPct}% · ${money(needsAmt)}</output></div>
    <div class="slider-row"><label for="wants-range">Wants</label>
      <input id="wants-range" type="range" min="5" max="50" value="${wantsPct}">
      <output id="wants-out">${wantsPct}% · ${money(wantsAmt)}</output></div>
    <div class="slider-row"><label>Savings</label>
      <span style="color:var(--muted); font-size:14px">Whatever is left</span>
      <output id="savings-out">${savingsPct}% · ${money(savingsAmt)}</output></div>
    <div class="split-bar">
      <span style="width:${needsPct}%; background:#1e4d3b"></span>
      <span style="width:${wantsPct}%; background:#d9930d"></span>
      <span style="width:${savingsPct}%; background:#2a7f6f"></span>
    </div>
    <div class="split-legend">
      <span><span class="dot" style="background:#1e4d3b"></span>Needs</span>
      <span><span class="dot" style="background:#d9930d"></span>Wants</span>
      <span><span class="dot" style="background:#2a7f6f"></span>Savings</span>
    </div>
    <p style="margin-top:14px" id="planner-verdict"></p>
  </div>

  <div class="card">
    <h2>What the split means</h2>
    <p class="sub">At ${money(pay)} a month, with ${needsPct}% / ${wantsPct}% / ${savingsPct}%:</p>
    <ul class="tx-list">
      <li><div><span class="tx-payee">Needs — rent, bills, food, travel</span><div class="tx-meta">${needsPct}% of pay</div></div><div class="tx-amount out">${money(needsAmt)}</div></li>
      <li><div><span class="tx-payee">Wants — eating out, fun, treats</span><div class="tx-meta">${wantsPct}% of pay</div></div><div class="tx-amount out">${money(wantsAmt)}</div></li>
      <li><div><span class="tx-payee">Savings &amp; extra debt payments</span><div class="tx-meta">${savingsPct}% of pay</div></div><div class="tx-amount in">${money(savingsAmt)}</div></li>
    </ul>
    <p>At this rate the household saves ${money(savingsAmt * 12)} in a year — enough to fill the emergency fund and still take the summer holiday.</p>
    <p><a href="#/budget">See how November compares →</a></p>
  </div>
</div>

<div class="card" style="margin-top:16px">
  <div class="card-head"><h2>Subscription audit</h2><span class="pill" id="sub-total"></span></div>
  <p class="sub">Tick the ones the household would actually miss. Unticked ones are money that could go to a goal instead.</p>
  <ul class="checks" id="sub-list">
    ${SUBSCRIPTIONS.map((s) => `<li><label><input type="checkbox" data-sub="${s.cost}" ${s.id === 's05' ? '' : 'checked'}> ${escapeHtml(s.name)} <span class="save">${money(s.cost)}/mo</span></label></li>`).join('')}
  </ul>
  <p id="sub-verdict" style="margin-top:12px"></p>
</div>`;
}

function updatePlannerOutputs() {
  const savingsPct = Math.max(0, 100 - needsPct - wantsPct);
  const set = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
  set('needs-out', `${needsPct}% · ${money((pay * needsPct) / 100)}`);
  set('wants-out', `${wantsPct}% · ${money((pay * wantsPct) / 100)}`);
  set('savings-out', `${savingsPct}% · ${money((pay * savingsPct) / 100)}`);
  const verdict = document.getElementById('planner-verdict');
  if (verdict) {
    verdict.innerHTML = savingsPct >= 20
      ? `<b>That works.</b> Savings at ${savingsPct}% meets the 20% guide — the emergency fund grows by ${money((pay * savingsPct) / 100)} a month.`
      : savingsPct >= 10
        ? `<b>Tight but workable.</b> Savings at ${savingsPct}% is below the 20% guide. Try trimming wants by a few points.`
        : `<b>Too tight.</b> Only ${savingsPct}% left for savings. Needs at ${needsPct}% leave no cushion — look at the subscription audit below.`;
  }
}

function updateSubVerdict() {
  const boxes = [...document.querySelectorAll('[data-sub]')];
  const kept = boxes.filter((b) => b.checked).reduce((s, b) => s + Number(b.dataset.sub), 0);
  const cut = boxes.filter((b) => !b.checked).reduce((s, b) => s + Number(b.dataset.sub), 0);
  const total = document.getElementById('sub-total');
  if (total) total.textContent = `${money(kept)} kept · ${money(cut)} cut`;
  const verdict = document.getElementById('sub-verdict');
  if (verdict) {
    verdict.innerHTML = cut > 0
      ? `Cutting ${money(cut)} a month frees <b>${money(cut * 12)} a year</b> — that alone would finish the washing-machine goal (${money(650 - 410)} to go) in about ${Math.max(1, Math.ceil((650 - 410) / cut))} month${Math.ceil((650 - 410) / cut) === 1 ? '' : 's'}.`
      : 'Everything is kept. The household pays $108.95 a month for subscriptions — worth a look every few months.';
  }
}

export function bindPlanner(rerender) {
  const payInput = document.getElementById('pay-input');
  const needs = document.getElementById('needs-range');
  const wants = document.getElementById('wants-range');
  if (payInput) payInput.addEventListener('input', () => { pay = Math.max(0, Number(payInput.value) || 0); updatePlannerOutputs(); });
  if (needs) needs.addEventListener('input', () => { needsPct = Number(needs.value); updatePlannerOutputs(); });
  if (wants) wants.addEventListener('input', () => { wantsPct = Number(wants.value); updatePlannerOutputs(); });
  document.querySelectorAll('[data-sub]').forEach((box) => box.addEventListener('change', updateSubVerdict));
  updatePlannerOutputs();
  updateSubVerdict();
}
