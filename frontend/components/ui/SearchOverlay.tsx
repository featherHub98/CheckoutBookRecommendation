'use client';

import { useUiStore } from '@/lib/store/ui-store';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useText } from '@/lib/useText';

const allBooks = ['Atomic Habits', 'Clean Code', 'Deep Work'];
const allAuthors = ['Cal Newport', 'Robert C. Martin'];
const allGenres = ['Productivity', 'Software', 'Self-help'];

export function SearchOverlay() {
  const { searchOpen, closeSearch } = useUiStore();
  const { text } = useText();
  const router = useRouter();
  const params = useParams();
  const locale = (params?.lang as string) || 'en';
  const [query, setQuery] = useState('');
  const [debounced, setDebounced] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!searchOpen) return;
    inputRef.current?.focus();
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSearch();
    };
    document.addEventListener('keydown', onEsc);
    return () => document.removeEventListener('keydown', onEsc);
  }, [searchOpen, closeSearch]);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(query.trim()), 300);
    return () => clearTimeout(timer);
  }, [query]);

  const suggestions = useMemo(() => {
    if (!debounced) return { books: [], authors: [], genres: [] };
    const includes = (v: string) => v.toLowerCase().includes(debounced.toLowerCase());
    return {
      books: allBooks.filter(includes).slice(0, 3),
      authors: allAuthors.filter(includes).slice(0, 2),
      genres: allGenres.filter(includes).slice(0, 3),
    };
  }, [debounced]);

  const total = suggestions.books.length + suggestions.authors.length + suggestions.genres.length;

  if (!searchOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/45 p-4" role="dialog" aria-modal="true">
      <div className="mx-auto max-w-3xl rounded-xl bg-white p-4 shadow-2xl">
        <input
          ref={inputRef}
          role="combobox"
          aria-expanded="true"
          aria-controls="global-search-listbox"
          className="focus-visible-ring h-11 w-full rounded-lg border border-neutral-300 px-3"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              router.push(`/${locale}/books?q=${encodeURIComponent(query)}`);
              closeSearch();
            }
          }}
          placeholder={text('search', 'Search')}
        />
        <p className="mt-2 text-xs text-neutral-500" aria-live="polite">{total} {text('resultsFound', 'results found')}</p>

        <div id="global-search-listbox" role="listbox" className="mt-3 space-y-4">
          <SearchSection title={text('books', 'Books')} items={suggestions.books} />
          <SearchSection title={text('authors', 'Authors')} items={suggestions.authors} />
          <SearchSection title={text('genre', 'Genres')} items={suggestions.genres} asChips />
        </div>
      </div>
    </div>
  );
}

function SearchSection({ title, items, asChips = false }: { title: string; items: string[]; asChips?: boolean }) {
  if (items.length === 0) return null;
  return (
    <section>
      <h3 className="text-xs font-semibold uppercase tracking-wide text-neutral-500">{title}</h3>
      {asChips ? (
        <div className="mt-2 flex flex-wrap gap-2">
          {items.map((item) => (
            <span key={item} role="option" aria-selected="false" className="rounded-full bg-brand-50 px-3 py-1 text-xs text-brand-700">
              {item}
            </span>
          ))}
        </div>
      ) : (
        <ul className="mt-2 space-y-1">
          {items.map((item) => (
            <li key={item} role="option" aria-selected="false" className="rounded-md px-2 py-2 text-sm hover:bg-neutral-50">
              {item}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
