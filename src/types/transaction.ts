export const transactionTypes = ['income', 'expense'] as const;
export type TransactionType = (typeof transactionTypes)[number];

export const categories = [
  'Salary',
  'Freelance',
  'Groceries',
  'Bills',
  'Transport',
  'Health',
  'Entertainment',
  'Savings',
  'Other',
] as const;

export type Category = (typeof categories)[number];

export interface Transaction {
  id: string;
  description: string;
  date: string;
  amount: number;
  type: TransactionType;
  category: Category;
}

export interface TransactionInput {
  description: string;
  date: string;
  amount: number;
  type: TransactionType;
  category: Category;
}

export type TransactionSortOption =
  | 'date-desc'
  | 'date-asc'
  | 'amount-desc'
  | 'amount-asc'
  | 'description-asc'
  | 'description-desc';

export interface TransactionFilters {
  type: TransactionType | 'all';
  category: Category | 'all';
  startDate: string;
  endDate: string;
  sortBy: TransactionSortOption;
}

export interface ExpenseByCategory {
  category: Category;
  total: number;
}

export interface BudgetSummary {
  totalIncome: number;
  totalExpenses: number;
  netBalance: number;
  expensesByCategory: ExpenseByCategory[];
}
