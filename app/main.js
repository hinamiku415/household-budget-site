// Hearth Ledger router: hash routes, one page per section of the household budget.
//
//   #/                dashboard
//   #/transactions    every transaction, add and delete
//   #/budget          category budgets, editable
//   #/bills           bill calendar, mark paid, add a bill
//   #/goals           savings goals, add funds, new goal
//   #/planner         50/30/20 planner and subscription audit
//   #/tips            guides and the year at a glance
//
// window.__shotReady is false while a page renders and true once it is on screen,
// so a screenshot script knows when to capture.

import { loadState, resetState } from './store.js';
import { dashboard, missing } from './views.js';
import { transactionsView, bindTransactions } from './views-transactions.js';
import { budgetView, bindBudget } from './views-budget.js';
import { billsView, bindBills } from './views-bills.js';
import { goalsView, bindGoals } from './views-goals.js';
import { plannerView, bindPlanner } from './views-planner.js';
import { tipsView } from './views-tips.js';

const app = document.getElementById('app');
let state = loadState();

// The transactions page asks for a full reset through this hook.
window.__resetLedger = () => {
  state = resetState();
};

const ROUTES = {
  '': { title: 'Hearth Ledger — Household Budget', view: dashboard, bind: null },
  transactions: { title: 'Transactions | Hearth Ledger', view: transactionsView, bind: bindTransactions },
  budget: { title: 'Budget | Hearth Ledger', view: budgetView, bind: bindBudget },
  bills: { title: 'Bills | Hearth Ledger', view: billsView, bind: bindBills },
  goals: { title: 'Savings Goals | Hearth Ledger', view: goalsView, bind: bindGoals },
  planner: { title: 'Planner | Hearth Ledger', view: plannerView, bind: bindPlanner },
  tips: { title: 'Budget Guides | Hearth Ledger', view: tipsView, bind: null },
};

function render() {
  window.__shotReady = false;
  const route = (location.hash.replace(/^#\/?/, '').split('/')[0] || '');
  const found = ROUTES[route];
  document.querySelectorAll('.topnav a').forEach((a) => {
    const r = a.getAttribute('href').replace(/^#\/?/, '');
    a.classList.toggle('active', r === route);
  });
  if (found) {
    document.title = found.title;
    app.innerHTML = found.view(state);
    if (found.bind) found.bind(state, render);
  } else {
    document.title = 'Not found | Hearth Ledger';
    app.innerHTML = missing();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
