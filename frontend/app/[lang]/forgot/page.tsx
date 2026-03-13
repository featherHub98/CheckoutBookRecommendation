'use client';

import { FormInput } from '@/components';
import { useText } from '@/lib/useText';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function ForgotPasswordPage() {
  const { text } = useText();
  const params = useParams();
  const locale = (params?.lang as string) || 'en';

  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-gradient-to-br from-brand-700 to-brand-500 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <h1 className="text-2xl font-bold">{text('forgotTitle', 'Forgot your password?')}</h1>
        <p className="mt-1 text-sm text-neutral-500">{text('forgotSubtitle', 'Enter your email and we will send a reset link.')}</p>
        <div className="mt-4 space-y-3">
          <FormInput label={text('email', 'Email')} type="email" required />
          <button className="h-11 w-full rounded-md bg-brand-600 text-sm font-semibold text-white">{text('sendResetLink', 'Send Reset Link')}</button>
          <Link className="text-sm text-brand-700" href={`/${locale}/login`}>
            {text('backToLogin', 'Back to Login')}
          </Link>
        </div>
      </div>
    </div>
  );
}
