import type { TransactionFilters } from '../types/transaction';

export const DEFAULT_FILTERS: TransactionFilters = {
  type: 'all',
  category: 'all',
  startDate: '',
  endDate: '',
  sortBy: 'date-desc',
};