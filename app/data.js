// Seed data for the Willow household — a family of four keeping a monthly budget.
// Maya earns $4,100 a month as a school nurse, Jon earns $2,750 as a bus mechanic.
// Every figure below is the household's November 2026 plan and what they have spent so far.

export const MONTH = 'November 2026';
export const MONTH_SHORT = 'Nov 2026';

export const HOUSEHOLD = {
  name: 'The Willow household',
  members: 'Maya & Jon, with kids Ada (9) and Leo (6)',
  income: 6850,
  incomeSources: [
    { source: 'Maya — school nurse salary', amount: 4100 },
    { source: 'Jon — bus mechanic salary', amount: 2750 },
  ],
};

export const CATEGORIES = [
  { id: 'housing', name: 'Housing', color: '#1e4d3b', budget: 1750 },
  { id: 'groceries', name: 'Groceries', color: '#2a7f6f', budget: 720 },
  { id: 'utilities', name: 'Utilities', color: '#3d7ea6', budget: 340 },
  { id: 'transport', name: 'Transport', color: '#d9930d', budget: 380 },
  { id: 'dining', name: 'Dining out', color: '#c25e7a', budget: 220 },
  { id: 'kids', name: 'Kids & school', color: '#7a5a8c', budget: 310 },
  { id: 'fun', name: 'Fun & treats', color: '#7a8a3c', budget: 180 },
  { id: 'health', name: 'Health', color: '#b3402a', budget: 150 },
];

export const SEED_TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', payee: 'Maple Street Rent', category: 'housing', amount: -1750, note: 'Monthly rent, paid 1st' },
  { id: 't02', date: '2026-11-02', payee: 'Green Grocer Market', category: 'groceries', amount: -148.60, note: 'Weekly shop: fruit, veg, pantry' },
  { id: 't03', date: '2026-11-03', payee: 'City Power & Light', category: 'utilities', amount: -132.40, note: 'Electric bill' },
  { id: 't04', date: '2026-11-04', payee: 'Maya — school nurse pay', category: 'income', amount: 2050, note: 'Paycheck 1 of 2' },
  { id: 't05', date: '2026-11-05', payee: 'Sunoco on Route 9', category: 'transport', amount: -46.20, note: 'Petrol for the family car' },
  { id: 't06', date: '2026-11-06', payee: 'Pasta Night Takeaway', category: 'dining', amount: -38.75, note: 'Friday pizza for the kids' },
  { id: 't07', date: '2026-11-07', payee: 'Green Grocer Market', category: 'groceries', amount: -121.35, note: 'Weekly shop' },
  { id: 't08', date: '2026-11-08', payee: 'Willow Library Book Fair', category: 'kids', amount: -24.00, note: 'Ada picked two books' },
  { id: 't09', date: '2026-11-09', payee: 'Jon — bus mechanic pay', category: 'income', amount: 1375, note: 'Paycheck 1 of 2' },
  { id: 't10', date: '2026-11-10', payee: 'Northside Water', category: 'utilities', amount: -58.90, note: 'Water bill' },
  { id: 't11', date: '2026-11-11', payee: 'Bright Smiles Dentist', category: 'health', amount: -85.00, note: "Leo's check-up" },
  { id: 't12', date: '2026-11-12', payee: 'Green Grocer Market', category: 'groceries', amount: -164.80, note: 'Weekly shop + Thanksgiving list start' },
  { id: 't13', date: '2026-11-13', payee: 'Cinema on Main', category: 'fun', amount: -42.00, note: 'Family film night, four tickets' },
  { id: 't14', date: '2026-11-14', payee: 'Bus Pass Top-up', category: 'transport', amount: -64.00, note: "Jon's monthly pass" },
  { id: 't15', date: '2026-11-15', payee: 'Maya — school nurse pay', category: 'income', amount: 2050, note: 'Paycheck 2 of 2' },
  { id: 't16', date: '2026-11-16', payee: 'Green Grocer Market', category: 'groceries', amount: -129.45, note: 'Weekly shop' },
  { id: 't17', date: '2026-11-17', payee: 'Corner Bakery', category: 'dining', amount: -18.50, note: 'Lunch with a friend' },
  { id: 't18', date: '2026-11-18', payee: 'Kids Soccer Club', category: 'kids', amount: -95.00, note: 'Winter term fees for Ada' },
  { id: 't19', date: '2026-11-19', payee: 'Phone & Internet', category: 'utilities', amount: -119.00, note: 'Monthly bundle' },
  { id: 't20', date: '2026-11-20', payee: 'Green Grocer Market', category: 'groceries', amount: -141.20, note: 'Weekly shop' },
  { id: 't21', date: '2026-11-21', payee: 'Thrift Books Online', category: 'fun', amount: -21.90, note: 'Two paperbacks for Maya' },
  { id: 't22', date: '2026-11-22', payee: 'Jon — bus mechanic pay', category: 'income', amount: 1375, note: 'Paycheck 2 of 2' },
  { id: 't23', date: '2026-11-23', payee: 'Sunoco on Route 9', category: 'transport', amount: -52.10, note: 'Petrol for the family car' },
  { id: 't24', date: '2026-11-24', payee: 'Pharmacy on Elm', category: 'health', amount: -32.40, note: 'Prescription refill' },
  { id: 't25', date: '2026-11-25', payee: 'Green Grocer Market', category: 'groceries', amount: -98.75, note: 'Thanksgiving groceries' },
  { id: 't26', date: '2026-11-26', payee: 'Thanksgiving Potluck', category: 'dining', amount: -46.30, note: 'Pie and cider to share' },
];

export const SEED_BILLS = [
  { id: 'b01', name: 'Rent — Maple Street', amount: 1750, dueDay: 1, autopay: true, paid: true, category: 'housing' },
  { id: 'b02', name: 'City Power & Light', amount: 132.40, dueDay: 3, autopay: true, paid: true, category: 'utilities' },
  { id: 'b03', name: 'Northside Water', amount: 58.90, dueDay: 10, autopay: false, paid: true, category: 'utilities' },
  { id: 'b04', name: 'Phone & Internet', amount: 119, dueDay: 19, autopay: true, paid: true, category: 'utilities' },
  { id: 'b05', name: 'Car insurance', amount: 148, dueDay: 28, autopay: true, paid: false, category: 'transport' },
  { id: 'b06', name: 'Kids Soccer Club', amount: 95, dueDay: 18, autopay: false, paid: true, category: 'kids' },
  { id: 'b07', name: 'Streaming bundle', amount: 24.99, dueDay: 27, autopay: true, paid: false, category: 'fun' },
  { id: 'b08', name: 'Gym — community centre', amount: 38, dueDay: 30, autopay: false, paid: false, category: 'health' },
];

export const SEED_GOALS = [
  { id: 'g01', name: 'Emergency fund', target: 5000, saved: 3250, note: 'Three months of bare-bones bills. $175 a month in.' },
  { id: 'g02', name: 'Summer holiday — the coast', target: 2400, saved: 940, note: 'A week by the sea in July. Saving $120 a month.' },
  { id: 'g03', name: 'New washing machine', target: 650, saved: 410, note: 'Ours rattles on spin. Nearly there.' },
  { id: 'g04', name: "Ada's bike fund", target: 280, saved: 165, note: 'Ada is saving her allowance toward it too.' },
];

// What the household spent each month this year, for the year-at-a-glance table.
export const MONTHLY_HISTORY = [
  { month: 'Jan', income: 6850, spent: 4810 },
  { month: 'Feb', income: 6850, spent: 4625 },
  { month: 'Mar', income: 6850, spent: 5190 },
  { month: 'Apr', income: 6850, spent: 4740 },
  { month: 'May', income: 6850, spent: 4985 },
  { month: 'Jun', income: 7010, spent: 5310 },
  { month: 'Jul', income: 6850, spent: 5420 },
  { month: 'Aug', income: 6850, spent: 5165 },
  { month: 'Sep', income: 6850, spent: 4890 },
  { month: 'Oct', income: 6850, spent: 5055 },
  { month: 'Nov', income: 6850, spent: 3431 },
];

export const SUBSCRIPTIONS = [
  { id: 's01', name: 'Streaming bundle', cost: 24.99 },
  { id: 's02', name: 'Music app', cost: 11.99 },
  { id: 's03', name: 'Kids learning app', cost: 9.99 },
  { id: 's04', name: 'Cloud photo storage', cost: 2.99 },
  { id: 's05', name: 'Meal-kit box (paused)', cost: 59.00 },
];
