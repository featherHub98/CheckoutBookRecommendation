import { XMarkIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import { ReactNode } from 'react';

interface AlertInlineProps {
  title: string;
  body: string;
  icon: ReactNode;
  variant: 'info' | 'success' | 'warning' | 'error';
  onDismiss?: () => void;
}

const variants = {
  info: 'border-info-500 bg-info-50 text-info-700',
  success: 'border-success-500 bg-success-50 text-success-700',
  warning: 'border-warning-500 bg-warning-50 text-warning-700',
  error: 'border-error-500 bg-error-50 text-error-700',
};

export function AlertInline({ title, body, icon, variant, onDismiss }: AlertInlineProps) {
  return (
    <div className={clsx('rounded-lg border-s-4 p-4', variants[variant])} role="alert">
      <div className="flex items-start gap-3">
        <span aria-hidden="true">{icon}</span>
        <div className="flex-1">
          <p className="text-sm font-semibold">{title}</p>
          <p className="text-sm">{body}</p>
        </div>
        {onDismiss ? (
          <button type="button" onClick={onDismiss} className="focus-visible-ring rounded-md" aria-label="dismiss">
            <XMarkIcon className="h-4 w-4" />
          </button>
        ) : null}
      </div>
    </div>
  );
}
