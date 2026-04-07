import type { Transaction } from '../../types/transaction';
import { formatCurrency } from '../../utils/currency';
import { formatDateTime } from '../../utils/date';
import { Button } from '../common/Button';
import { EmptyState } from '../common/EmptyState';

interface TransactionListProps {
  transactions: Transaction[];
  loading: boolean;
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: string) => void;
}

export const TransactionList = ({
  transactions,
  loading,
  onEdit,
  onDelete,
}: TransactionListProps) => {
  if (loading) {
    return (
      <div className="rounded-[28px] border border-line bg-panel p-5 shadow-card">
        <p className="text-sm text-fog">Loading transactions...</p>
      </div>
    );
  }

  if (transactions.length === 0) {
    return (
      <EmptyState
        title="No transactions found"
        description="Add your first transaction or adjust the filters to see matching activity."
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-[28px] border border-line bg-panel shadow-card">
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-fogSoft">Ledger</p>
          <h2 className="text-xl font-semibold text-ink">Transactions</h2>
        </div>
        <p className="text-sm text-fog">{transactions.length} total</p>
      </div>

      <div className="hidden grid-cols-[1.4fr_1fr_0.8fr_0.9fr_1fr_160px] gap-3 border-b border-line px-5 py-3 text-xs uppercase tracking-[0.18em] text-fogSoft lg:grid">
        <span>Description</span>
        <span>Date & time</span>
        <span>Type</span>
        <span>Category</span>
        <span className="text-right">Amount</span>
        <span className="text-right">Actions</span>
      </div>

      <div className="divide-y divide-line">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className="grid gap-4 px-5 py-4 transition hover:bg-slate-50 lg:grid-cols-[1.4fr_1fr_0.8fr_0.9fr_1fr_160px] lg:items-center"
          >
            <div>
              <p className="font-medium text-ink">{transaction.description}</p>
              <p className="mt-1 text-sm text-fog lg:hidden">{formatDateTime(transaction.date)}</p>
            </div>

            <p className="hidden text-sm text-fog lg:block">{formatDateTime(transaction.date)}</p>

            <span
              className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold ${transaction.type === 'income'
                  ? 'bg-emerald-50 text-success'
                  : 'bg-rose-50 text-danger'
                }`}
            >
              {transaction.type}
            </span>

            <p className="text-sm text-inkSoft">{transaction.category}</p>

            <p
              className={`text-sm font-semibold lg:text-right ${transaction.type === 'income' ? 'text-success' : 'text-danger'
                }`}
            >
              {transaction.type === 'income' ? '+' : '-'} {formatCurrency(transaction.amount)}
            </p>

            <div className="flex gap-2 lg:justify-end">
              <Button variant="ghost" onClick={() => onEdit(transaction)}>Edit</Button>
              <Button variant="danger" onClick={() => onDelete(transaction.id)}>Delete</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};