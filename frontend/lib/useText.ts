'use client';

import { useMessages } from 'next-intl';

export function useText() {
  const messages = useMessages() as Record<string, unknown>;

  const text = (key: string, fallback: string) => {
    const parts = key.split('.');
    let value: unknown = messages;
    for (const part of parts) {
      if (value && typeof value === 'object') {
        value = (value as Record<string, unknown>)[part];
      } else {
        value = undefined;
      }
    }
    return typeof value === 'string' ? value : fallback;
  };

  return { text };
}
