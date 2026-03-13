'use client';

import { FormInput } from '@/components';
import { useText } from '@/lib/useText';

export default function ResetPasswordPage() {
  const { text } = useText();

  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-gradient-to-br from-brand-700 to-brand-500 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <h1 className="text-2xl font-bold">{text('setNewPassword', 'Set new password')}</h1>
        <div className="mt-4 space-y-3">
          <FormInput label={text('newPassword', 'New Password')} type="password" required />
          <FormInput label={text('confirmPassword', 'Confirm Password')} type="password" required />
          <div className="h-2 rounded-full bg-neutral-100">
            <div className="h-2 w-1/2 rounded-full bg-warning-500" />
          </div>
          <button className="h-11 w-full rounded-md bg-brand-600 text-sm font-semibold text-white">{text('resetButton', 'Reset Password')}</button>
        </div>
      </div>
    </div>
  );
}
