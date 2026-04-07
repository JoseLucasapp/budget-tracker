import type { SelectHTMLAttributes } from 'react';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
}

export const Select = ({ label, error, className = '', children, ...props }: SelectProps) => {
  return (
    <label className="flex flex-col gap-2 text-sm">
      <span className="font-medium text-inkSoft">{label}</span>
      <select
        className={`rounded-2xl border border-line bg-panelSoft px-4 py-3 text-sm text-ink outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/10 ${className}`}
        {...props}
      >
        {children}
      </select>
      {error ? <span className="text-xs text-danger">{error}</span> : null}
    </label>
  );
};