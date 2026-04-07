import type { TransactionInput } from '../types/transaction';

export interface ValidationErrors {
  description?: string;
  date?: string;
  amount?: string;
}

export const validateTransaction = (input: TransactionInput): ValidationErrors => {
  const errors: ValidationErrors = {};

  if (!input.description.trim()) {
    errors.description = 'Description is required.';
  }

  if (!input.date) {
    errors.date = 'Date and time are required.';
  }

  if (!Number.isFinite(input.amount) || input.amount <= 0) {
    errors.amount = 'Amount must be greater than zero.';
  }

  return errors;
};
