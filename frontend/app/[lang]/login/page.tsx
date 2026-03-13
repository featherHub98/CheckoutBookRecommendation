'use client';

import { FormInput } from '@/components';
import { useText } from '@/lib/useText';

export default function LoginPage() {
  const { text } = useText();
  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-gradient-to-br from-brand-700 to-brand-500 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <h1 className="text-2xl font-bold">{text('welcomeBack', 'Welcome back')}</h1>
        <div className="mt-4 space-y-3">
          <FormInput label={text('email', 'Email')} type="email" required />
          <FormInput label={text('password', 'Password')} type="password" required />
          <button className="h-11 w-full rounded-md bg-brand-600 text-sm font-semibold text-white">{text('signIn', 'Sign In')}</button>
          <button className="h-11 w-full rounded-md border border-neutral-200 text-sm">{text('signInGoogle', 'Sign in with Google')}</button>
        </div>
      </div>
    </div>
  );
}
