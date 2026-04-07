import { CATEGORY_OPTIONS } from '../../constants/categories';
import type { TransactionFilters as Filters } from '../../types/transaction';
import { Button } from '../common/Button';
import { Input } from '../common/Input';
import { Select } from '../common/Select';

interface TransactionFiltersProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
  onReset: () => void;
}

export const TransactionFilters = ({ filters, onChange, onReset }: TransactionFiltersProps) => {
  return (
    <div className="rounded-[28px] border border-line bg-panel p-5 shadow-card">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-fogSoft">Reporting</p>
          <h2 className="mt-2 text-xl font-semibold text-ink">Filter transactions</h2>
        </div>

        <Button variant="ghost" onClick={onReset}>
          Clear filters
        </Button>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <Select
          label="Type"
          value={filters.type}
          onChange={(event) =>
            onChange({ ...filters, type: event.target.value as Filters['type'] })
          }
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </Select>

        <Select
          label="Category"
          value={filters.category}
          onChange={(event) =>
            onChange({ ...filters, category: event.target.value as Filters['category'] })
          }
        >
          <option value="all">All</option>
          {CATEGORY_OPTIONS.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </Select>

        <Input
          label="Start date"
          type="date"
          value={filters.startDate}
          onChange={(event) =>
            onChange({ ...filters, startDate: event.target.value })
          }
        />

        <Input
          label="End date"
          type="date"
          value={filters.endDate}
          onChange={(event) =>
            onChange({ ...filters, endDate: event.target.value })
          }
        />

        <Select
          label="Sort by"
          value={filters.sortBy}
          onChange={(event) =>
            onChange({ ...filters, sortBy: event.target.value as Filters['sortBy'] })
          }
        >
          <option value="date-desc">Newest first</option>
          <option value="date-asc">Oldest first</option>
          <option value="amount-desc">Highest amount</option>
          <option value="amount-asc">Lowest amount</option>
          <option value="description-asc">Description A–Z</option>
          <option value="description-desc">Description Z–A</option>
        </Select>
      </div>
    </div>
  );
};