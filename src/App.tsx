import { useRef, useState } from 'react';
import { AppHeader } from './components/layout/AppHeader';
import { AppShell } from './components/layout/AppShell';
import { SummaryCard } from './components/summary/SummaryCard';
import { ExpenseBreakdown } from './components/summary/ExpenseBreakdown';
import { TransactionFilters } from './components/transactions/TransactionFilters';
import { TransactionForm } from './components/transactions/TransactionForm';
import { TransactionList } from './components/transactions/TransactionList';
import { DEFAULT_FILTERS } from './constants/filters';
import { useBudgetTracker } from './hooks/useBudgetTracker';
import type { Transaction } from './types/transaction';

function App() {
  const {
    filteredTransactions,
    summary,
    filters,
    setFilters,
    saveTransaction,
    removeTransaction,
    loading,
    submitting,
    error,
  } = useBudgetTracker();

  const [currentTransaction, setCurrentTransaction] = useState<Transaction | null>(null);
  const formSectionRef = useRef<HTMLDivElement | null>(null);

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm('Delete this transaction?');

    if (!confirmed) {
      return;
    }

    await removeTransaction(id);

    if (currentTransaction?.id === id) {
      setCurrentTransaction(null);
    }
  };

  const handleEdit = (transaction: Transaction) => {
    setCurrentTransaction(transaction);

    const isMobile = window.innerWidth < 1280;

    if (isMobile) {
      requestAnimationFrame(() => {
        formSectionRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      });
    }
  };

  return (
    <AppShell>
      <AppHeader />

      {error ? (
        <div className="mb-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      ) : null}

      <section className="grid gap-4 lg:grid-cols-[1.2fr_1.2fr_1.2fr_1.6fr]">
        <SummaryCard label="Total income" value={summary.totalIncome} accent="success" />
        <SummaryCard label="Total expenses" value={summary.totalExpenses} accent="danger" />
        <SummaryCard label="Net balance" value={summary.netBalance} accent="neutral" />
        <ExpenseBreakdown items={summary.expensesByCategory} />
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1.15fr_1.85fr]">
        <div ref={formSectionRef} className="space-y-6">
          <TransactionForm
            currentTransaction={currentTransaction}
            submitting={submitting}
            onCancelEdit={() => setCurrentTransaction(null)}
            onSubmit={async (input, id) => {
              await saveTransaction(input, id);
              setCurrentTransaction(null);
            }}
          />

          <TransactionFilters
            filters={filters}
            onChange={setFilters}
            onReset={() => setFilters(DEFAULT_FILTERS)}
          />
        </div>

        <TransactionList
          transactions={filteredTransactions}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </section>
    </AppShell>
  );
}

export default App;