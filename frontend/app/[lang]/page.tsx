'use client';

import { BookCard, Chip } from '@/components';
import { useText } from '@/lib/useText';
import Link from 'next/link';
import { useParams } from 'next/navigation';

const demoBooks = Array.from({ length: 4 }, (_, i) => ({
  id: `${i}`,
  title: `Book ${i + 1}`,
  author: `Author ${i + 1}`,
  genre: i % 2 ? 'Fantasy' : 'Science',
  rating: 4.2,
  reviewCount: 112 + i,
  coverUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=700',
  status: 'available' as const,
}));

export default function HomePage() {
  const params = useParams();
  const locale = (params?.lang as string) || 'en';
  const { text } = useText();

  return (
    <div className="bg-neutral-50">
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-700 to-brand-500 px-4 pb-16 pt-14 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-extrabold md:text-5xl">{text('heroTitle', 'Your Digital Library Experience')}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/90">{text('heroSubtitle', 'Discover, borrow, and review books with modern tools.')}</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href={`/${locale}/books`} className="rounded-md bg-white px-5 py-3 text-sm font-semibold text-brand-700">
              {text('browseBooks', 'Browse Books')}
            </Link>
            <Link href={`/${locale}/discover`} className="rounded-md border border-white/40 px-5 py-3 text-sm font-semibold">
              {text('discover', 'Discover')}
            </Link>
          </div>
          <div className="mx-auto mt-8 max-w-2xl">
            <input className="focus-visible-ring h-11 w-full rounded-lg border-0 px-4 text-neutral-900" placeholder={text('search', 'Search')} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10">
        <h2 className="mb-4 text-2xl font-bold text-neutral-900">{text('featuredBooks', 'Featured Books')}</h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {demoBooks.map((book) => (
            <BookCard key={book.id} variant="grid" {...book} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-10">
        <h2 className="mb-4 text-2xl font-bold text-neutral-900">{text('browseByGenre', 'Browse by Genre')}</h2>
        <div className="flex flex-wrap gap-2">
          {['Fiction', 'History', 'Science', 'Business', 'Poetry', 'Mystery', 'Travel', 'Art'].map((genre) => (
            <Chip key={genre} label={genre} variant="filled" />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="mb-3 text-xl font-bold">{text('continueReading', 'Continue Reading')}</h3>
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <article key={i} className="rounded-lg border border-neutral-200 bg-white p-4">
                  <p className="font-semibold text-neutral-800">{text('book', 'Book')} {i}</p>
                  <div className="mt-2 h-2 rounded-full bg-neutral-100">
                    <div className="h-2 rounded-full bg-brand-600" style={{ width: `${30 + i * 20}%` }} />
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div>
            <h3 className="mb-3 text-xl font-bold">{text('trendingNow', 'Trending Now')}</h3>
            <ol className="space-y-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <li key={i} className="flex items-center gap-3 rounded-lg border border-neutral-200 bg-white p-3">
                  <span className="text-xl font-bold text-brand-600">#{i}</span>
                  <img src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=200" alt="book cover" className="h-12 w-10 rounded object-cover" />
                  <div>
                    <p className="font-medium">{text('sampleTitle', 'Sample title')}</p>
                    <p className="text-xs text-neutral-500">{text('borrowCount', 'Borrow count')}: {220 - i * 5}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}