'use client';

import { BookCard } from '@/components';
import { useText } from '@/lib/useText';

const rows = ['becauseYouRead', 'popularInGenre', 'readersLikeYou', 'hiddenGems'];

export default function RecommendationsPage() {
  const { text } = useText();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <header className="rounded-2xl bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-bold text-neutral-900">{text('yourReadingProfile', 'Your Reading Profile')}</h1>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <Stat label={text('booksRead', 'Books read')} value="42" />
          <Stat label={text('topGenres', 'Top genres')} value="Sci-Fi, History" />
          <Stat label={text('avgRatingGiven', 'Avg rating')} value="4.3" />
        </div>
      </header>

      <div className="mt-8 space-y-8">
        {rows.map((row) => (
          <section key={row}>
            <h2 className="mb-3 text-xl font-semibold">{text(row, row)}</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }, (_, i) => (
                <BookCard
                  key={`${row}-${i}`}
                  variant="grid"
                  title={`${text('book', 'Book')} ${i + 1}`}
                  author={text('author', 'Author')}
                  genre="Fantasy"
                  rating={4.4}
                  reviewCount={120}
                  coverUrl="https://images.unsplash.com/photo-1515098506762-79e1384e9d8e?w=600"
                  status="available"
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <article className="rounded-xl border border-neutral-200 bg-neutral-50 p-4">
      <p className="text-sm text-neutral-500">{label}</p>
      <p className="mt-1 text-lg font-bold text-neutral-900">{value}</p>
    </article>
  );
}
