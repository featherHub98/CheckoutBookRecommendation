import { XMarkIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';

interface ChipProps {
  label: string;
  variant?: 'outline' | 'filled' | 'removable';
  onRemove?: () => void;
  className?: string;
}

export function Chip({ label, variant = 'filled', onRemove, className }: ChipProps) {
  const base = 'inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium';
  const map = {
    outline: 'border border-neutral-300 bg-transparent text-neutral-700',
    filled: 'bg-brand-50 text-brand-700',
    removable: 'bg-neutral-100 text-neutral-700',
  } as const;

  return (
    <span className={clsx(base, map[variant], className)}>
      {label}
      {variant === 'removable' && onRemove ? (
        <button type="button" aria-label={`remove-${label}`} onClick={onRemove} className="focus-visible-ring rounded-full">
          <XMarkIcon className="h-3 w-3" />
        </button>
      ) : null}
    </span>
  );
}
