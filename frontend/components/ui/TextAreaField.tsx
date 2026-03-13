import clsx from 'clsx';
import { forwardRef, TextareaHTMLAttributes, useId } from 'react';

interface TextAreaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  maxChars?: number;
}

export const TextAreaField = forwardRef<HTMLTextAreaElement, TextAreaFieldProps>(function TextAreaField(
  { label, error, id, required, maxChars = 1000, value, className, ...props },
  ref
) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const count = typeof value === 'string' ? value.length : 0;

  return (
    <div className="space-y-1">
      <label htmlFor={inputId} className="block text-sm font-medium text-neutral-700">
        {label}
      </label>
      <textarea
        ref={ref}
        id={inputId}
        required={required}
        aria-required={required ? 'true' : 'false'}
        aria-invalid={error ? 'true' : 'false'}
        className={clsx(
          'focus-visible-ring min-h-30 max-h-96 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm',
          error ? 'border-error-500 bg-error-50' : 'bg-white',
          className
        )}
        {...props}
      />
      <p className={clsx('text-xs', count > Math.floor(maxChars * 0.9) ? 'text-error-500' : 'text-neutral-500')}>
        {count}/{maxChars}
      </p>
      {error ? (
        <p role="alert" className="text-xs text-error-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}
);