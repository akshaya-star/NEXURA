'use client';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className = '', ...props }: InputProps) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-[var(--color-text-secondary)]">{label}</label>
      )}
      <input
        className={`
          w-full h-14 px-4 rounded-xl
          bg-[var(--color-surface-2)] border
          text-[var(--color-text-primary)]
          placeholder-[var(--color-text-disabled)]
          focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-blue)] focus:border-transparent
          ${error ? 'border-[var(--color-error)]' : 'border-[var(--color-border)]'}
          ${className}
        `}
        {...props}
      />
      {error && <p className="text-sm text-[var(--color-error)]">{error}</p>}
    </div>
  );
}
