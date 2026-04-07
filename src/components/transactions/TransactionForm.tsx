import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { CATEGORY_OPTIONS } from '../../constants/categories';
import type { Transaction, TransactionInput } from '../../types/transaction';
import { validateTransaction, type ValidationErrors } from '../../utils/validation';
import { Button } from '../common/Button';
import { Input } from '../common/Input';
import { Select } from '../common/Select';

interface TransactionFormProps {
  currentTransaction?: Transaction | null;
  submitting: boolean;
  onCancelEdit: () => void;
  onSubmit: (input: TransactionInput, id?: string) => Promise<void>;
}

interface TransactionFormValues {
  description: string;
  date: string;
  amount: string;
  type: TransactionInput['type'];
  category: TransactionInput['category'];
}

const createInitialState = (): TransactionFormValues => ({
  description: '',
  date: new Date().toISOString().slice(0, 16),
  amount: '',
  type: 'expense',
  category: 'Groceries',
});

export const TransactionForm = ({
  currentTransaction,
  submitting,
  onCancelEdit,
  onSubmit,
}: TransactionFormProps) => {
  const [values, setValues] = useState<TransactionFormValues>(createInitialState());
  const [errors, setErrors] = useState<ValidationErrors>({});

  useEffect(() => {
    if (currentTransaction) {
      setValues({
        description: currentTransaction.description,
        date: currentTransaction.date,
        amount: String(currentTransaction.amount),
        type: currentTransaction.type,
        category: currentTransaction.category,
      });
      setErrors({});
      return;
    }

    setValues(createInitialState());
    setErrors({});
  }, [currentTransaction]);

  const heading = useMemo(
    () => (currentTransaction ? 'Edit transaction' : 'Add transaction'),
    [currentTransaction],
  );

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const normalizedInput: TransactionInput = {
      description: values.description.trim(),
      date: values.date,
      amount: Number(values.amount),
      type: values.type,
      category: values.category,
    };

    const nextErrors = validateTransaction(normalizedInput);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    await onSubmit(normalizedInput, currentTransaction?.id);

    if (!currentTransaction) {
      setValues(createInitialState());
    }
  };

  return (
    <form className="rounded-[28px] border border-line bg-panel p-5 shadow-card" onSubmit={submit}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-fogSoft">Transactions</p>
          <h2 className="mt-2 text-xl font-semibold text-ink">{heading}</h2>
        </div>

        {currentTransaction ? (
          <Button type="button" variant="ghost" onClick={onCancelEdit}>
            Cancel edit
          </Button>
        ) : null}
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <Input
          label="Description"
          placeholder="e.g. Design retainer"
          value={values.description}
          error={errors.description}
          onChange={(event) => setValues((prev) => ({ ...prev, description: event.target.value }))}
        />

        <Input
          label="Amount"
          type="number"
          step="0.01"
          min="0"
          placeholder="0.00"
          value={values.amount}
          error={errors.amount}
          onChange={(event) => setValues((prev) => ({ ...prev, amount: event.target.value }))}
        />

        <Input
          label="Date & time"
          type="datetime-local"
          value={values.date}
          error={errors.date}
          onChange={(event) => setValues((prev) => ({ ...prev, date: event.target.value }))}
        />

        <Select
          label="Type"
          value={values.type}
          onChange={(event) =>
            setValues((prev) => ({
              ...prev,
              type: event.target.value as TransactionInput['type'],
            }))
          }
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </Select>

        <Select
          label="Category"
          value={values.category}
          className="md:col-span-2"
          onChange={(event) =>
            setValues((prev) => ({
              ...prev,
              category: event.target.value as TransactionInput['category'],
            }))
          }
        >
          {CATEGORY_OPTIONS.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </Select>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <Button type="submit" disabled={submitting}>
          {submitting ? 'Saving...' : currentTransaction ? 'Save changes' : 'Add transaction'}
        </Button>

        {currentTransaction ? (
          <Button type="button" variant="secondary" onClick={onCancelEdit}>
            Keep original
          </Button>
        ) : null}
      </div>
    </form>
  );
};