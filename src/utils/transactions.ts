import type { BudgetSummary, Transaction, TransactionFilters } from '../types/transaction';
import { isWithinDateRange } from './date';

export const sortTransactionsByDate = (transactions: Transaction[]): Transaction[] => {
  return [...transactions].sort((left, right) => {
    return new Date(right.date).getTime() - new Date(left.date).getTime();
  });
};

export const filterTransactions = (
  transactions: Transaction[],
  filters: TransactionFilters,
): Transaction[] => {
  return transactions.filter((transaction) => {
    const matchesType = filters.type === 'all' || transaction.type === filters.type;
    const matchesCategory = filters.category === 'all' || transaction.category === filters.category;
    const matchesDate = isWithinDateRange(transaction.date, filters.startDate, filters.endDate);

    return matchesType && matchesCategory && matchesDate;
  });
};

export const calculateBudgetSummary = (transactions: Transaction[]): BudgetSummary => {
  const totalIncome = transactions
    .filter((transaction) => transaction.type === 'income')
    .reduce((total, transaction) => total + transaction.amount, 0);

  const expenseTransactions = transactions.filter((transaction) => transaction.type === 'expense');

  const totalExpenses = expenseTransactions.reduce((total, transaction) => total + transaction.amount, 0);

  const expensesByCategory = expenseTransactions.reduce<BudgetSummary['expensesByCategory']>((groups, transaction) => {
    const existing = groups.find((group) => group.category === transaction.category);

    if (existing) {
      existing.total += transaction.amount;
      return groups;
    }

    groups.push({
      category: transaction.category,
      total: transaction.amount,
    });

    return groups;
  }, []);

  expensesByCategory.sort((left, right) => right.total - left.total);

  return {
    totalIncome,
    totalExpenses,
    netBalance: totalIncome - totalExpenses,
    expensesByCategory,
  };
};
