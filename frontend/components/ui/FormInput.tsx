'use client';

import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import { forwardRef, InputHTMLAttributes, useId, useState } from 'react';

interface FormInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label: string;
  error?: string;
  helperText?: string;
}

export const FormInput = forwardRef<HTMLInputElement, FormInputProps>(function FormInput(
  { label, error, helperText, className, id, required, type = 'text', ...props },
  ref
) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const helpId = `${inputId}-help`;
  const errorId = `${inputId}-error`;
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const resolvedType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className="space-y-1">
      <label htmlFor={inputId} className="block text-sm font-medium text-neutral-700">
        {label}
      </label>
      <div className="relative">
        <input
          ref={ref}
          id={inputId}
          type={resolvedType}
          required={required}
          aria-required={required ? 'true' : 'false'}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={clsx(helperText && helpId, error && errorId) || undefined}
          className={clsx(
            'focus-visible-ring h-11 w-full rounded-lg border px-3 py-2 text-sm text-neutral-800',
            error ? 'border-error-500 bg-error-50' : 'border-neutral-300 bg-white',
            props.disabled ? 'cursor-not-allowed bg-neutral-100 text-neutral-400 opacity-70' : '',
            className
          )}
          {...props}
        />
        {isPassword ? (
          <button
            type="button"
            className="focus-visible-ring absolute inset-y-0 my-auto h-8 rounded-md pe-2 ps-2 text-neutral-500"
            style={{ insetInlineEnd: 4 }}
            aria-label={showPassword ? 'hide-password' : 'show-password'}
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? <EyeSlashIcon className="h-4 w-4" /> : <EyeIcon className="h-4 w-4" />}
          </button>
        ) : null}
      </div>
      {helperText ? (
        <p id={helpId} className="text-xs text-neutral-500">
          {helperText}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} role="alert" className="text-xs text-error-700">
          {error}
        </p>
      ) : null}
    </div>
  );
});
