'use client';

import { useEffect } from 'react';
import { useUiStore } from '@/lib/store/ui-store';

export function ToastStack({ rtl }: { rtl: boolean }) {
  const { toasts, removeToast } = useUiStore();

  useEffect(() => {
    const timers = toasts.map((toast) =>
      setTimeout(() => removeToast(toast.id), toast.type === 'error' ? 6000 : toast.duration ?? 4000)
    );
    return () => timers.forEach((timer) => clearTimeout(timer));
  }, [toasts, removeToast]);

  return (
    <div
      className={`fixed bottom-4 z-[70] flex w-[min(90vw,420px)] flex-col gap-2 ${rtl ? 'start-4' : 'end-4'}`}
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="animate-slideInUp rounded-xl bg-neutral-900 px-5 py-4 text-white shadow-xl"
          role={toast.type === 'error' ? 'alert' : 'status'}
        >
          <div className="flex items-center justify-between gap-2">
            <p>{toast.message}</p>
            {toast.actionLabel ? (
              <button className="text-accent-300" onClick={toast.onAction}>
                {toast.actionLabel}
              </button>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}
