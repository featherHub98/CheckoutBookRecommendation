import clsx from 'clsx';

export type StatusVariant = 'success' | 'warning' | 'error' | 'info' | 'neutral';

interface StatusBadgeProps {
  label: string;
  variant: StatusVariant;
  className?: string;
}

const styles: Record<StatusVariant, string> = {
  success: 'bg-success-50 text-success-700',
  warning: 'bg-warning-50 text-warning-700',
  error: 'bg-error-50 text-error-700',
  info: 'bg-info-50 text-info-700',
  neutral: 'bg-neutral-100 text-neutral-500',
};

export function StatusBadge({ label, variant, className }: StatusBadgeProps) {
  return (
    <span className={clsx('rounded-md px-2 py-1 text-xs font-medium', styles[variant], className)}>
      {label}
    </span>
  );
}
