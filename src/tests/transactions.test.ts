import { calculateBudgetSummary, filterTransactions } from '../utils/transactions';
import type { Transaction } from '../types/transaction';

const transactions: Transaction[] = [
  {
    id: '1',
    description: 'Salary',
    amount: 4000,
    type: 'income',
    category: 'Salary',
    date: '2026-04-01T09:00',
  },
  {
    id: '2',
    description: 'Market',
    amount: 250,
    type: 'expense',
    category: 'Groceries',
    date: '2026-04-02T12:00',
  },
  {
    id: '3',
    description: 'Uber',
    amount: 40,
    type: 'expense',
    category: 'Transport',
    date: '2026-04-03T18:00',
  },
];

describe('transaction utilities', () => {
  it('calculates summary totals and expense grouping', () => {
    const summary = calculateBudgetSummary(transactions);

    expect(summary.totalIncome).toBe(4000);
    expect(summary.totalExpenses).toBe(290);
    expect(summary.netBalance).toBe(3710);
    expect(summary.expensesByCategory).toEqual([
      { category: 'Groceries', total: 250 },
      { category: 'Transport', total: 40 },
    ]);
  });

  it('filters transactions by type, category, and date range', () => {
    const filtered = filterTransactions(transactions, {
      type: 'expense',
      category: 'Groceries',
      startDate: '2026-04-02',
      endDate: '2026-04-02',
    });

    expect(filtered).toHaveLength(1);
    expect(filtered[0].description).toBe('Market');
  });
});
