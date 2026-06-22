import { ButtonHTMLAttributes, ReactNode } from 'react';
import clsx from 'clsx';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  icon?: ReactNode;
}

export function Button({ children, className, icon, variant = 'primary', ...props }: ButtonProps) {
  return (
    <button
      className={clsx(
        'inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60',
        variant === 'primary' && 'bg-signal text-white hover:bg-teal-800',
        variant === 'secondary' && 'border border-field bg-white text-ink hover:bg-mist',
        variant === 'danger' && 'bg-danger text-white hover:bg-red-800',
        className,
      )}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}
