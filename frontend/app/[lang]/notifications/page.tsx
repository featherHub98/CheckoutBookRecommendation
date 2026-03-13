'use client';

import { useText } from '@/lib/useText';
import { BellAlertIcon, Cog6ToothIcon } from '@heroicons/react/24/outline';

export default function NotificationsPage() {
  const { text } = useText();

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">{text('notifications', 'Notifications')}</h1>
        <div className="flex gap-2">
          <button className="rounded-md border border-neutral-200 px-3 py-2 text-sm">{text('markAllRead', 'Mark all read')}</button>
          <button className="rounded-md border border-neutral-200 p-2" aria-label={text('settings', 'Settings')}>
            <Cog6ToothIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="mb-4 flex gap-2">
        {['all', 'unread', 'borrows', 'system'].map((tab) => (
          <button key={tab} className="rounded-md bg-neutral-100 px-3 py-2 text-sm text-neutral-700">
            {text(tab, tab)}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {Array.from({ length: 8 }, (_, i) => {
          const unread = i < 3;
          return (
            <article
              key={i}
              className={`flex items-start gap-3 rounded-lg border-s-2 p-4 ${unread ? 'border-brand-500 bg-brand-50' : 'border-transparent bg-white'} border border-neutral-200`}
            >
              <BellAlertIcon className="mt-0.5 h-5 w-5 text-brand-600" />
              <div className="flex-1">
                <p className="text-sm text-neutral-800">{text('notificationMessage', 'A requested book is now available.')}</p>
                <p className="mt-1 text-xs text-neutral-500">{text('minutesAgo', '2 minutes ago')}</p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
