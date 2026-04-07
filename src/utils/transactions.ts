import type {
  BudgetSummary,
  Transaction,
  TransactionFilters,
  TransactionSortOption,
} from '../types/transaction';
import { isWithinDateRange } from './date';

export const sortTransactions = (
  transactions: Transaction[],
  sortBy: TransactionSortOption,
): Transaction[] => {
  return [...transactions].sort((left, right) => {
    switch (sortBy) {
      case 'date-asc':
        return new Date(left.date).getTime() - new Date(right.date).getTime();

      case 'date-desc':
        return new Date(right.date).getTime() - new Date(left.date).getTime();

      case 'amount-asc':
        return Math.abs(left.amount) - Math.abs(right.amount);

      case 'amount-desc':
        return Math.abs(right.amount) - Math.abs(left.amount);

      case 'description-asc':
        return left.description.localeCompare(right.description);

      case 'description-desc':
        return right.description.localeCompare(left.description);

      default:
        return new Date(right.date).getTime() - new Date(left.date).getTime();
    }
  });
};

export const filterTransactions = (
  transactions: Transaction[],
  filters: TransactionFilters,
): Transaction[] => {
  const filtered = transactions.filter((transaction) => {
    const matchesType =
      filters.type === 'all' || transaction.type === filters.type;

    const matchesCategory =
      filters.category === 'all' || transaction.category === filters.category;

    const matchesDate = isWithinDateRange(
      transaction.date,
      filters.startDate,
      filters.endDate,
    );

    return matchesType && matchesCategory && matchesDate;
  });

  return sortTransactions(filtered, filters.sortBy);
};

export const calculateBudgetSummary = (transactions: Transaction[]): BudgetSummary => {
  const totalIncome = transactions
    .filter((transaction) => transaction.type === 'income')
    .reduce((total, transaction) => total + transaction.amount, 0);

  const expenseTransactions = transactions.filter(
    (transaction) => transaction.type === 'expense',
  );

  const totalExpenses = expenseTransactions.reduce(
    (total, transaction) => total + transaction.amount,
    0,
  );

  const expensesByCategory = expenseTransactions.reduce<BudgetSummary['expensesByCategory']>(
    (groups, transaction) => {
      const existing = groups.find(
        (group) => group.category === transaction.category,
      );

      if (existing) {
        existing.total += transaction.amount;
        return groups;
      }

      groups.push({
        category: transaction.category,
        total: transaction.amount,
      });

      return groups;
    },
    [],
  );

  expensesByCategory.sort((left, right) => right.total - left.total);

  return {
    totalIncome,
    totalExpenses,
    netBalance: totalIncome - totalExpenses,
    expensesByCategory,
  };
};

export const sortTransactionsByDate = (transactions: Transaction[]): Transaction[] => {
  return sortTransactions(transactions, 'date-desc');
};