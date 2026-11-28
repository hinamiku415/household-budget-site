// Guides page: plain, specific advice for a household managing its money,
// plus the year at a glance.

import { MONTHLY_HISTORY } from './data.js';
import { money } from './format.js';
import { barChart } from './charts.js';

export function tipsView() {
  const bars = MONTHLY_HISTORY.map((m) => ({
    label: m.month,
    value: m.spent,
    color: m.month === 'Nov' ? '#d9930d' : '#1e4d3b',
  }));
  const max = Math.max(...MONTHLY_HISTORY.map((m) => m.spent)) * 1.1;
  const avgSpent = Math.round(MONTHLY_HISTORY.slice(0, 10).reduce((s, m) => s + m.spent, 0) / 10);
  const best = MONTHLY_HISTORY.slice(0, 10).reduce((a, b) => (b.spent < a.spent ? b : a));

  return `<div class="page-head">
  <p class="kicker">Guides</p>
  <h1>Budget guides that actually help</h1>
  <p>Short, specific advice for a household of four on $6,850 a month — the same numbers the rest of this site runs on.</p>
</div>

<div class="grid grid-main">
  <div class="card">
    <h2>Start here: five habits</h2>
    <ol class="tip-list">
      <li><b>Pay yourself first.</b> On payday, move savings out before spending starts. This household moves $295 per payday — $175 to the emergency fund, $120 to the holiday — and has not missed one in eleven months.</li>
      <li><b>One weekly shop, one list.</b> Groceries usually run about $720 a month once the household planned meals on Sunday and shopped once — November ran to $804 because of the Thanksgiving shop. A second trip midweek is where the extras creep in.</li>
      <li><b>Give every dollar a job.</b> The November plan totals $4,050 of spending against $6,850 of income. The other $2,800 is not “leftover” — it is assigned to the emergency fund, the holiday and the washing machine.</li>
      <li><b>Check the three leaky categories.</b> Dining out, fun and groceries are the only ones that move fast. A two-minute look on Wednesday catches a drift before the weekend spends it.</li>
      <li><b>Keep one month of bills in cash.</b> The emergency fund target is $5,000 — three months of bare-bones bills. At $175 a month it fills in about ten more months.</li>
    </ol>
  </div>

  <div>
    <div class="card">
      <h2>The year at a glance</h2>
      <p class="sub">Spending by month, January to November 2026. Average: ${money(avgSpent)} a month.</p>
      ${barChart(bars, max)}
      <p style="margin-top:8px">${best.month} was the cheapest month at ${money(best.spent)}. July was the dearest at ${money(5420)} — the summer holiday deposit and new school shoes landed together.</p>
    </div>
    <div class="card" style="margin-top:16px">
      <h2>When money is tight</h2>
      <p class="sub">In order — do the first thing before the second.</p>
      <p>1. Call the bill companies before a payment is late; most will move a due date once. 2. Pause the meal-kit box and the music app — $70.99 a month. 3. Cook from the pantry for a week; the household did this in March and spent $412 on groceries instead of $720. 4. Never skip the car insurance to save cash — a missed payment costs more than the premium.</p>
      <p><a href="#/planner">Run the numbers in the planner →</a></p>
    </div>
  </div>
</div>

<div class="grid grid-2" style="margin-top:16px">
  <div class="card">
    <h2>Groceries: the $80-a-month win</h2>
    <p>Four moves, each worth about $20 a month: plan five dinners and repeat two of them; buy store-brand beans, rice, oats and tinned tomatoes; shop the reduced shelf first and freeze what will keep; and keep a running list on the fridge so nothing is bought twice. The household's November grocery spend is $804.15 against a $720 plan — the Thanksgiving shop pushed it over, and December's plan already allows for it.</p>
  </div>
  <div class="card">
    <h2>Talking about money with kids</h2>
    <p>Ada (9) and Leo (6) each get $5 a week. Ada is saving hers toward a bike — $165 of the $280 target is hers and the household's together. The rule at home: if you want it this week, it comes from your jar; if you can wait a month, the household helps. Leo learned it the hard way with a toy dinosaur in September and now waits.</p>
  </div>
</div>`;
}
