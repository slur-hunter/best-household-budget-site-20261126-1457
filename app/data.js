// HomeLedger — one fixed dataset for the Wijaya household, November 2026.
// Every figure on every view is computed from this file, so the totals agree
// everywhere. Amounts are US dollars. November expense total is $3,080.00
// against $4,850.00 of income, a $1,770.00 surplus (36.5% savings rate).

export const DATA = {
  household: {
    name: 'Wijaya Family',
    members: ['Budi Wijaya', 'Sari Wijaya', 'Maya Wijaya', 'Dimas Wijaya'],
    month: 'November 2026',
    currency: 'USD',
    openingBalance: 2140.0,
  },

  // Monthly household income: $4,850 from three named sources.
  incomeSources: [
    { source: 'Software Engineer salary', who: 'Budi Wijaya', amount: 3400.0 },
    { source: 'Part-time teaching', who: 'Sari Wijaya', amount: 950.0 },
    { source: 'Weekend market stall', who: 'Budi & Sari Wijaya', amount: 500.0 },
  ],

  categories: [
    'Housing',
    'Groceries',
    'Transport',
    'Utilities',
    'Dining Out',
    'Entertainment',
    'Health',
    'Shopping',
  ],

  // Monthly budget per category. "spent" is always computed from transactions.
  budgets: [
    { category: 'Housing', planned: 1200.0 },
    { category: 'Groceries', planned: 600.0 },
    { category: 'Transport', planned: 300.0 },
    { category: 'Utilities', planned: 220.0 },
    { category: 'Dining Out', planned: 200.0 },
    { category: 'Entertainment', planned: 150.0 },
    { category: 'Health', planned: 150.0 },
    { category: 'Shopping', planned: 300.0 },
  ],

  goals: [
    { id: 'emergency', name: 'Emergency Fund', target: 6000.0, saved: 4250.0, monthly: 300.0, note: 'Six months of essentials, for the unexpected.' },
    { id: 'holiday', name: 'Family Holiday', target: 2500.0, saved: 1180.0, monthly: 200.0, note: 'A week by the coast next school break.' },
    { id: 'fridge', name: 'New Fridge', target: 900.0, saved: 540.0, monthly: 120.0, note: 'The old one hums louder every month.' },
    { id: 'education', name: 'Education Fund', target: 5000.0, saved: 2300.0, monthly: 250.0, note: 'Maya and Dimas, term fees and books.' },
  ],

  bills: [
    { id: 'rent', name: 'Rent — Greenfield Apartments', amount: 1100.0, due: '2026-11-01', paid: true },
    { id: 'insurance', name: 'Home insurance — HomeGuard', amount: 50.0, due: '2026-11-03', paid: true },
    { id: 'electricity', name: 'Electricity — PLN', amount: 86.4, due: '2026-11-04', paid: true },
    { id: 'netflix', name: 'Netflix', amount: 15.49, due: '2026-11-05', paid: true },
    { id: 'water', name: 'Water utility', amount: 34.2, due: '2026-11-07', paid: false },
    { id: 'internet', name: 'Internet — Telkom', amount: 45.0, due: '2026-11-09', paid: false },
    { id: 'spotify', name: 'Spotify', amount: 9.99, due: '2026-11-12', paid: false },
    { id: 'gym', name: 'Gym membership', amount: 35.0, due: '2026-11-14', paid: false },
    { id: 'mobile', name: 'Mobile plan', amount: 28.5, due: '2026-11-16', paid: false },
  ],

  // Jun–Oct 2026: category spending per month. November is computed live
  // from the transaction list below, so the trend always matches the ledger.
  // Monthly totals: Jun $2,950 · Jul $3,120 · Aug $2,890 · Sep $3,240 · Oct $3,010.
  months: [
    { month: 'Jun 2026', income: 4850.0, cats: { Housing: 1150, Groceries: 590, Transport: 265, Utilities: 198, 'Dining Out': 205, Entertainment: 132, Health: 95, Shopping: 315 } },
    { month: 'Jul 2026', income: 4850.0, cats: { Housing: 1150, Groceries: 640, Transport: 290, Utilities: 215, 'Dining Out': 260, Entertainment: 165, Health: 140, Shopping: 260 } },
    { month: 'Aug 2026', income: 4850.0, cats: { Housing: 1150, Groceries: 575, Transport: 250, Utilities: 205, 'Dining Out': 190, Entertainment: 120, Health: 110, Shopping: 290 } },
    { month: 'Sep 2026', income: 4850.0, cats: { Housing: 1150, Groceries: 680, Transport: 310, Utilities: 230, 'Dining Out': 285, Entertainment: 180, Health: 155, Shopping: 250 } },
    { month: 'Oct 2026', income: 4850.0, cats: { Housing: 1150, Groceries: 605, Transport: 275, Utilities: 208, 'Dining Out': 225, Entertainment: 145, Health: 118, Shopping: 284 } },
  ],

  // November 2026 ledger: 48 lines. Category sums (verified):
  // Housing $1,150 · Groceries $620 · Transport $280 · Utilities $210 ·
  // Dining Out $240 · Entertainment $150 · Health $120 · Shopping $310.
  // Expenses $3,080 · income $4,850 · surplus $1,770.
  transactions: [
    { id: 1, date: '2026-11-01', merchant: 'Budi Wijaya — salary', category: 'Income', amount: 3400.0, kind: 'income' },
    { id: 2, date: '2026-11-01', merchant: 'Greenfield Apartments — rent', category: 'Housing', amount: 1100.0, kind: 'expense' },
    { id: 3, date: '2026-11-02', merchant: 'FreshMart Supermarket', category: 'Groceries', amount: 96.4, kind: 'expense' },
    { id: 4, date: '2026-11-02', merchant: 'City Bus Pass', category: 'Transport', amount: 45.0, kind: 'expense' },
    { id: 5, date: '2026-11-03', merchant: 'HomeGuard Insurance', category: 'Housing', amount: 50.0, kind: 'expense' },
    { id: 6, date: '2026-11-03', merchant: 'Warung Sederhana', category: 'Dining Out', amount: 28.75, kind: 'expense' },
    { id: 7, date: '2026-11-04', merchant: 'PLN Electricity', category: 'Utilities', amount: 86.4, kind: 'expense' },
    { id: 8, date: '2026-11-04', merchant: 'Uniqlo', category: 'Shopping', amount: 68.4, kind: 'expense' },
    { id: 9, date: '2026-11-05', merchant: 'Sari Wijaya — teaching', category: 'Income', amount: 950.0, kind: 'income' },
    { id: 10, date: '2026-11-05', merchant: 'Pasar Pagi Market', category: 'Groceries', amount: 42.75, kind: 'expense' },
    { id: 11, date: '2026-11-05', merchant: 'Netflix', category: 'Entertainment', amount: 15.49, kind: 'expense' },
    { id: 12, date: '2026-11-06', merchant: 'Shell Petrol', category: 'Transport', amount: 52.3, kind: 'expense' },
    { id: 13, date: '2026-11-06', merchant: 'Apotek Sehat Pharmacy', category: 'Health', amount: 22.75, kind: 'expense' },
    { id: 14, date: '2026-11-07', merchant: 'Water Utility', category: 'Utilities', amount: 34.2, kind: 'expense' },
    { id: 15, date: '2026-11-07', merchant: 'Cinema XXI', category: 'Entertainment', amount: 24.0, kind: 'expense' },
    { id: 16, date: '2026-11-08', merchant: 'FreshMart Supermarket', category: 'Groceries', amount: 88.2, kind: 'expense' },
    { id: 17, date: '2026-11-08', merchant: 'Kopi Kenangan', category: 'Dining Out', amount: 12.4, kind: 'expense' },
    { id: 18, date: '2026-11-09', merchant: 'Telkom Internet', category: 'Utilities', amount: 45.0, kind: 'expense' },
    { id: 19, date: '2026-11-10', merchant: 'Tokopedia', category: 'Shopping', amount: 54.9, kind: 'expense' },
    { id: 20, date: '2026-11-11', merchant: 'GoRide Taxi', category: 'Transport', amount: 18.5, kind: 'expense' },
    { id: 21, date: '2026-11-12', merchant: 'GreenGrocer', category: 'Groceries', amount: 54.6, kind: 'expense' },
    { id: 22, date: '2026-11-12', merchant: 'Spotify', category: 'Entertainment', amount: 9.99, kind: 'expense' },
    { id: 23, date: '2026-11-13', merchant: 'Pizza Hut', category: 'Dining Out', amount: 42.6, kind: 'expense' },
    { id: 24, date: '2026-11-14', merchant: 'Shell Petrol', category: 'Transport', amount: 48.75, kind: 'expense' },
    { id: 25, date: '2026-11-14', merchant: 'Gym Membership', category: 'Health', amount: 35.0, kind: 'expense' },
    { id: 26, date: '2026-11-15', merchant: 'Weekend Market Stall', category: 'Income', amount: 500.0, kind: 'income' },
    { id: 27, date: '2026-11-15', merchant: 'FreshMart Supermarket', category: 'Groceries', amount: 102.35, kind: 'expense' },
    { id: 28, date: '2026-11-15', merchant: 'Board Game Night', category: 'Entertainment', amount: 32.5, kind: 'expense' },
    { id: 29, date: '2026-11-16', merchant: 'Mobile Plan', category: 'Utilities', amount: 28.5, kind: 'expense' },
    { id: 30, date: '2026-11-16', merchant: 'IKEA', category: 'Shopping', amount: 92.3, kind: 'expense' },
    { id: 31, date: '2026-11-17', merchant: 'Warung Sederhana', category: 'Dining Out', amount: 31.25, kind: 'expense' },
    { id: 32, date: '2026-11-18', merchant: 'Pasar Pagi Market', category: 'Groceries', amount: 38.9, kind: 'expense' },
    { id: 33, date: '2026-11-19', merchant: 'GoRide Taxi', category: 'Transport', amount: 22.4, kind: 'expense' },
    { id: 34, date: '2026-11-19', merchant: 'Dental Checkup', category: 'Health', amount: 45.0, kind: 'expense' },
    { id: 35, date: '2026-11-20', merchant: 'Kopi Kenangan', category: 'Dining Out', amount: 14.8, kind: 'expense' },
    { id: 36, date: '2026-11-21', merchant: 'FreshMart Supermarket', category: 'Groceries', amount: 91.15, kind: 'expense' },
    { id: 37, date: '2026-11-21', merchant: 'Cinema XXI', category: 'Entertainment', amount: 28.0, kind: 'expense' },
    { id: 38, date: '2026-11-22', merchant: 'Shell Petrol', category: 'Transport', amount: 55.15, kind: 'expense' },
    { id: 39, date: '2026-11-22', merchant: 'Sushi Tei', category: 'Dining Out', amount: 58.9, kind: 'expense' },
    { id: 40, date: '2026-11-23', merchant: 'Gas Utility', category: 'Utilities', amount: 15.9, kind: 'expense' },
    { id: 41, date: '2026-11-23', merchant: 'Tokopedia', category: 'Shopping', amount: 41.75, kind: 'expense' },
    { id: 42, date: '2026-11-24', merchant: 'GreenGrocer', category: 'Groceries', amount: 47.8, kind: 'expense' },
    { id: 43, date: '2026-11-24', merchant: 'Apotek Sehat Pharmacy', category: 'Health', amount: 17.25, kind: 'expense' },
    { id: 44, date: '2026-11-25', merchant: 'Steam Games', category: 'Entertainment', amount: 40.02, kind: 'expense' },
    { id: 45, date: '2026-11-26', merchant: 'City Bus Pass', category: 'Transport', amount: 37.9, kind: 'expense' },
    { id: 46, date: '2026-11-26', merchant: 'Pizza Hut', category: 'Dining Out', amount: 51.3, kind: 'expense' },
    { id: 47, date: '2026-11-27', merchant: 'FreshMart Supermarket', category: 'Groceries', amount: 57.85, kind: 'expense' },
    { id: 48, date: '2026-11-28', merchant: 'Uniqlo', category: 'Shopping', amount: 52.65, kind: 'expense' },
  ],
};
