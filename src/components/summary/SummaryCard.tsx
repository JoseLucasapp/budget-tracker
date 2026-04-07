import { formatCurrency } from '../../utils/currency';

interface SummaryCardProps {
  label: string;
  value: number;
  accent?: 'neutral' | 'success' | 'danger';
}

export const SummaryCard = ({ label, value, accent = 'neutral' }: SummaryCardProps) => {
  const accentClass =
    accent === 'success'
      ? 'text-success'
      : accent === 'danger'
        ? 'text-danger'
        : 'text-ink';

  return (
    <div className="rounded-[28px] border border-line bg-panel p-5 shadow-card">
      <p className="text-xs uppercase tracking-[0.18em] text-fogSoft">{label}</p>
      <p className={`mt-4 text-3xl font-semibold tracking-tight ${accentClass}`}>
        {formatCurrency(value)}
      </p>
    </div>
  );
};