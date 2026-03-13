'use client';

import { AppDialog, DataTable, FormInput, TextAreaField } from '@/components';
import { useText } from '@/lib/useText';
import { useState } from 'react';

const rows = Array.from({ length: 10 }, (_, i) => ({
  id: `${i + 1}`,
  cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=200',
  title: `Book ${i + 1}`,
  author: `Author ${i + 1}`,
  genre: i % 2 ? 'History' : 'Fiction',
  status: i % 3 ? 'Available' : 'Checked Out',
}));

export default function AdminBooksPage() {
  const { text } = useText();
  const [selected, setSelected] = useState<string[]>([]);
  const [open, setOpen] = useState(false);

  const toggle = (id: string) => setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  const toggleAll = () => setSelected((prev) => (prev.length === rows.length ? [] : rows.map((r) => r.id)));

  return (
    <div className="grid min-h-[calc(100vh-64px)] grid-cols-1 lg:grid-cols-[240px_1fr]">
      <aside className="border-e border-neutral-200 bg-white p-4">
        {['dashboard', 'books', 'authors', 'members', 'borrows', 'notifications', 'settings'].map((item) => (
          <button key={item} className={`mb-1 block w-full rounded-md px-3 py-2 text-start text-sm ${item === 'books' ? 'bg-brand-50 text-brand-700' : 'text-neutral-700'}`}>
            {text(item, item)}
          </button>
        ))}
      </aside>

      <main className="p-4">
        <div className="rounded-xl border border-neutral-200 bg-white p-4">
          <div className="flex flex-wrap items-center gap-2">
            <input className="h-11 flex-1 rounded-lg border border-neutral-300 px-3" placeholder={text('searchBooks', 'Search books...')} />
            <select className="h-11 rounded-lg border border-neutral-300 px-3 text-sm"><option>{text('genre', 'Genre')}</option></select>
            <select className="h-11 rounded-lg border border-neutral-300 px-3 text-sm"><option>{text('status', 'Status')}</option></select>
            <select className="h-11 rounded-lg border border-neutral-300 px-3 text-sm"><option>{text('sort', 'Sort')}</option></select>
            <button className="h-11 rounded-md bg-brand-600 px-4 text-sm font-semibold text-white" onClick={() => setOpen(true)}>
              {text('addNewBook', 'Add New Book')}
            </button>
          </div>

          {selected.length > 0 ? (
            <div className="mt-3 flex gap-2 rounded-md bg-brand-50 p-2 text-sm">
              <button>{text('deleteSelected', 'Delete selected')}</button>
              <button>{text('changeStatus', 'Change status')}</button>
              <button>{text('export', 'Export')}</button>
            </div>
          ) : null}

          <div className="mt-4">
            <DataTable rows={rows} selected={selected} onToggle={toggle} onToggleAll={toggleAll} />
          </div>
        </div>
      </main>

      <AppDialog open={open} onClose={() => setOpen(false)} title={text('addEditBook', 'Add/Edit Book')} size="lg">
        <div className="grid gap-3 md:grid-cols-2">
          <FormInput label={text('title', 'Title')} required />
          <FormInput label={text('subtitle', 'Subtitle')} />
          <FormInput label={text('author', 'Author')} required />
          <FormInput label={text('genre', 'Genre')} required />
          <FormInput label={text('language', 'Language')} />
          <FormInput label={text('publicationYear', 'Publication Year')} />
          <FormInput label={text('bookIsbn', 'ISBN')} />
          <FormInput label={text('publisher', 'Publisher')} />
        </div>
        <div className="mt-3">
          <TextAreaField label={text('description', 'Description')} />
        </div>
      </AppDialog>
    </div>
  );
}
