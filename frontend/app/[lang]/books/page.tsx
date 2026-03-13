'use client';

import { BookCard, Chip, Pagination } from '@/components';
import { useText } from '@/lib/useText';
import { useEffect, useMemo, useState } from 'react';

type ListingBook = {
  id: string;
  title: string;
  author: string;
  genre: string;
  rating: number;
  reviewCount: number;
  coverUrl: string;
  status: 'available' | 'checked_out' | 'reserved' | 'ebook' | 'unavailable';
};

const mockBooks: ListingBook[] = Array.from({ length: 12 }, (_, i) => ({
  id: `${i + 1}`,
  title: `Book ${i + 1}`,
  author: `Author ${i + 1}`,
  genre: i % 2 === 0 ? 'Fiction' : 'Science',
  rating: 3.8 + (i % 3) * 0.4,
  reviewCount: 12 + i,
  coverUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600',
  status: i % 4 === 0 ? 'checked_out' : 'available',
}));

export default function BooksListingPage() {
  const { text } = useText();
  const [query, setQuery] = useState('');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [page, setPage] = useState(1);
  const [activeFilters, setActiveFilters] = useState<string[]>(['Fiction']);

  useEffect(() => {
    const stored = localStorage.getItem('book-view-mode');
    if (stored === 'grid' || stored === 'list') setView(stored);
  }, []);

  const filtered = useMemo(
    () => mockBooks.filter((b) => b.title.toLowerCase().includes(query.toLowerCase())),
    [query]
  );

  const clearFilter = (value: string) => setActiveFilters((prev) => prev.filter((x) => x !== value));

  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 lg:grid-cols-[260px_1fr]">
      <aside className="hidden rounded-xl border border-neutral-200 bg-white p-4 lg:block">
        <h2 className="text-base font-semibold">{text('filters', 'Filters')}</h2>
        <div className="mt-4 space-y-4">
          <FilterSection title={text('genre', 'Genre')} />
          <FilterSection title={text('author', 'Author')} />
          <FilterSection title={text('language', 'Language')} />
          <FilterSection title={text('format', 'Format')} />
          <FilterSection title={text('rating', 'Rating')} />
          <FilterSection title={text('availability', 'Availability')} />
        </div>
      </aside>

      <main>
        <div className="rounded-xl border border-neutral-200 bg-white p-4">
          <div className="flex flex-wrap items-center gap-2">
            <input
              className="focus-visible-ring h-11 flex-1 rounded-lg border border-neutral-300 px-3"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder={text('searchBooks', 'Search books...')}
            />
            <select className="h-11 rounded-lg border border-neutral-300 px-3 text-sm">
              <option>{text('mostRelevant', 'Most Relevant')}</option>
              <option>{text('newest', 'Newest')}</option>
              <option>{text('topRated', 'Top Rated')}</option>
              <option>{text('mostBorrowed', 'Most Borrowed')}</option>
              <option>{text('sortAZ', 'A-Z')}</option>
            </select>
            <button
              className={`rounded-md px-3 py-2 text-sm ${view === 'grid' ? 'bg-brand-600 text-white' : 'bg-neutral-100'}`}
              onClick={() => {
                setView('grid');
                localStorage.setItem('book-view-mode', 'grid');
              }}
            >
              {text('grid', 'Grid')}
            </button>
            <button
              className={`rounded-md px-3 py-2 text-sm ${view === 'list' ? 'bg-brand-600 text-white' : 'bg-neutral-100'}`}
              onClick={() => {
                setView('list');
                localStorage.setItem('book-view-mode', 'list');
              }}
            >
              {text('list', 'List')}
            </button>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {activeFilters.map((item) => (
              <Chip key={item} label={item} variant="removable" onRemove={() => clearFilter(item)} />
            ))}
            <button className="text-sm text-brand-700 underline">{text('clearAllFilters', 'Clear All Filters')}</button>
          </div>

          <p className="mt-4 text-sm text-neutral-600">{filtered.length.toLocaleString()} {text('booksFound', 'books found')}</p>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-6 rounded-xl border border-neutral-200 bg-white p-10 text-center">
            <p className="text-lg font-semibold text-neutral-800">{text('noResultsFor', 'No results')}</p>
            <p className="mt-1 text-sm text-neutral-500">{text('tryAnotherQuery', 'Try another query or clear filters.')}</p>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            <div className={view === 'grid' ? 'grid gap-4 sm:grid-cols-2 xl:grid-cols-3' : 'space-y-3'}>
              {filtered.map((book) => (
                <BookCard key={book.id} variant={view} {...book} />
              ))}
            </div>
            <Pagination page={page} totalPages={12} onPageChange={setPage} />
          </div>
        )}
      </main>
    </div>
  );
}

function FilterSection({ title }: { title: string }) {
  return (
    <details open className="rounded-md border border-neutral-100 p-2">
      <summary className="cursor-pointer text-sm font-medium">{title}</summary>
      <div className="mt-2 space-y-2 text-sm text-neutral-600">
        <label className="block"><input type="checkbox" className="me-2" />Option 1</label>
        <label className="block"><input type="checkbox" className="me-2" />Option 2</label>
      </div>
    </details>
  );
}
