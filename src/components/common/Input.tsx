import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = ({ label, error, className = '', ...props }: InputProps) => {
  return (
    <label className="flex flex-col gap-2 text-sm">
      <span className="font-medium text-inkSoft">{label}</span>
      <input
        className={`rounded-2xl border border-line bg-panelSoft px-4 py-3 text-sm text-ink outline-none transition placeholder:text-fogSoft focus:border-accent focus:ring-4 focus:ring-accent/10 ${className}`}
        {...props}
      />
      {error ? <span className="text-xs text-danger">{error}</span> : null}
    </label>
  );
};