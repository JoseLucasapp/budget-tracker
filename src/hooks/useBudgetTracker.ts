import { useEffect, useMemo, useReducer, useState } from 'react';
import { transactionService } from '../services/transactionService';
import type { Transaction, TransactionFilters, TransactionInput } from '../types/transaction';
import { DEFAULT_FILTERS } from '../constants/filters';
import { calculateBudgetSummary, filterTransactions, sortTransactionsByDate } from '../utils/transactions';

interface BudgetTrackerState {
  transactions: Transaction[];
  loading: boolean;
  error: string;
}

type Action =
  | { type: 'LOAD_START' }
  | { type: 'LOAD_SUCCESS'; payload: Transaction[] }
  | { type: 'LOAD_ERROR'; payload: string }
  | { type: 'CREATE_SUCCESS'; payload: Transaction }
  | { type: 'UPDATE_SUCCESS'; payload: Transaction }
  | { type: 'DELETE_SUCCESS'; payload: string };

const initialState: BudgetTrackerState = {
  transactions: [],
  loading: true,
  error: '',
};

const reducer = (state: BudgetTrackerState, action: Action): BudgetTrackerState => {
  switch (action.type) {
    case 'LOAD_START':
      return { ...state, loading: true, error: '' };
    case 'LOAD_SUCCESS':
      return {
        ...state,
        loading: false,
        error: '',
        transactions: sortTransactionsByDate(action.payload),
      };
    case 'LOAD_ERROR':
      return { ...state, loading: false, error: action.payload };
    case 'CREATE_SUCCESS':
      return {
        ...state,
        transactions: sortTransactionsByDate([action.payload, ...state.transactions]),
      };
    case 'UPDATE_SUCCESS':
      return {
        ...state,
        transactions: sortTransactionsByDate(
          state.transactions.map((transaction) =>
            transaction.id === action.payload.id ? action.payload : transaction,
          ),
        ),
      };
    case 'DELETE_SUCCESS':
      return {
        ...state,
        transactions: state.transactions.filter((transaction) => transaction.id !== action.payload),
      };
    default:
      return state;
  }
};

export const useBudgetTracker = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [filters, setFilters] = useState<TransactionFilters>(DEFAULT_FILTERS);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const load = async () => {
      dispatch({ type: 'LOAD_START' });

      try {
        const transactions = await transactionService.getTransactions();
        dispatch({ type: 'LOAD_SUCCESS', payload: transactions });
      } catch {
        dispatch({ type: 'LOAD_ERROR', payload: 'Unable to load transactions.' });
      }
    };

    void load();
  }, []);

  const filteredTransactions = useMemo(
    () => filterTransactions(state.transactions, filters),
    [filters, state.transactions],
  );

  const summary = useMemo(
    () => calculateBudgetSummary(filteredTransactions),
    [filteredTransactions],
  );

  const saveTransaction = async (payload: TransactionInput, id?: string): Promise<void> => {
    setSubmitting(true);

    try {
      if (id) {
        const updated = await transactionService.updateTransaction(id, payload);
        dispatch({ type: 'UPDATE_SUCCESS', payload: updated });
      } else {
        const created = await transactionService.createTransaction(payload);
        dispatch({ type: 'CREATE_SUCCESS', payload: created });
      }
    } finally {
      setSubmitting(false);
    }
  };

  const removeTransaction = async (id: string): Promise<void> => {
    setSubmitting(true);

    try {
      await transactionService.deleteTransaction(id);
      dispatch({ type: 'DELETE_SUCCESS', payload: id });
    } finally {
      setSubmitting(false);
    }
  };

  return {
    transactions: state.transactions,
    filteredTransactions,
    summary,
    filters,
    setFilters,
    saveTransaction,
    removeTransaction,
    loading: state.loading,
    submitting,
    error: state.error,
  };
};
