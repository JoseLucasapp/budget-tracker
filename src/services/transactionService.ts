import { seedTransactions } from '../constants/seed';
import { readStorage, writeStorage } from './storageService';
import type { Transaction, TransactionInput } from '../types/transaction';

const simulateLatency = async (): Promise<void> => {
  await new Promise((resolve) => window.setTimeout(resolve, 180));
};

const generateId = (): string => {
  return `txn-${crypto.randomUUID()}`;
};

const sanitizeTransactions = (value: unknown): Transaction[] => {
  if (!Array.isArray(value)) {
    return seedTransactions;
  }

  const safe = value.filter((item): item is Transaction => {
    if (typeof item !== 'object' || item === null) {
      return false;
    }

    const candidate = item as Record<string, unknown>;
    return typeof candidate.id === 'string'
      && typeof candidate.description === 'string'
      && typeof candidate.date === 'string'
      && typeof candidate.amount === 'number'
      && (candidate.type === 'income' || candidate.type === 'expense')
      && typeof candidate.category === 'string';
  });

  return safe.length > 0 ? safe : seedTransactions;
};

export const transactionService = {
  async getTransactions(): Promise<Transaction[]> {
    await simulateLatency();
    const stored = readStorage<unknown>(seedTransactions);
    const safe = sanitizeTransactions(stored);
    writeStorage(safe);
    return safe;
  },

  async createTransaction(input: TransactionInput): Promise<Transaction> {
    await simulateLatency();
    const current = sanitizeTransactions(readStorage<unknown>(seedTransactions));
    const created: Transaction = {
      id: generateId(),
      ...input,
    };
    const next = [created, ...current];
    writeStorage(next);
    return created;
  },

  async updateTransaction(id: string, input: TransactionInput): Promise<Transaction> {
    await simulateLatency();
    const current = sanitizeTransactions(readStorage<unknown>(seedTransactions));
    const index = current.findIndex((transaction) => transaction.id === id);

    if (index === -1) {
      throw new Error('Transaction not found.');
    }

    const updated: Transaction = { id, ...input };
    const next = [...current];
    next[index] = updated;
    writeStorage(next);
    return updated;
  },

  async deleteTransaction(id: string): Promise<void> {
    await simulateLatency();
    const current = sanitizeTransactions(readStorage<unknown>(seedTransactions));
    const next = current.filter((transaction) => transaction.id !== id);
    writeStorage(next);
  },
};
