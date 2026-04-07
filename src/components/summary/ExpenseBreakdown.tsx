import type { ExpenseByCategory } from '../../types/transaction';
import { formatCurrency } from '../../utils/currency';

export const ExpenseBreakdown = ({ items }: { items: ExpenseByCategory[] }) => {
  const maxValue = Math.max(...items.map((item) => item.total), 1);

  return (
    <div className="rounded-[28px] border border-line bg-panel p-5 shadow-card">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-fogSoft">Expense breakdown</p>
          <h2 className="mt-2 text-xl font-semibold text-ink">By category</h2>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        {items.length === 0 ? (
          <p className="text-sm text-fog">No expense categories match the current filters.</p>
        ) : (
          items.map((item) => (
            <div key={item.category}>
              <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                <span className="font-medium text-inkSoft">{item.category}</span>
                <span className="font-semibold text-ink">{formatCurrency(item.total)}</span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-accent"
                  style={{ width: `${Math.min(item.total / maxValue, 1) * 100}%` }}
                />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};