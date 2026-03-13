'use client';

import { BookCard, StatusBadge, AppDialog, FormInput, TextAreaField } from '@/components';
import { useText } from '@/lib/useText';
import { useState } from 'react';

export default function BookDetailPage() {
  const { text } = useText();
  const [openReview, setOpenReview] = useState(false);
  const [reviewText, setReviewText] = useState('');

  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 lg:grid-cols-[70%_30%]">
      <section className="space-y-6">
        <nav className="text-sm text-neutral-500">Home / Books / Detail</nav>
        <header>
          <h1 className="text-4xl font-bold">{text('sampleTitle', 'Sample Title')}</h1>
          <p className="mt-2 text-neutral-600">{text('by', 'by')} {text('author', 'Author')}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <StatusBadge label={text('available', 'Available')} variant="success" />
            <StatusBadge label={text('ebook', 'Ebook')} variant="info" />
          </div>
        </header>

        <article className="rounded-xl border border-neutral-200 bg-white p-5">
          <h2 className="text-xl font-semibold">{text('description', 'Description')}</h2>
          <p className="mt-2 text-sm text-neutral-700">
            {text('longDescription', 'This is a complete overview of the selected book including metadata, publication details, and contextual information for readers.')}
          </p>
        </article>

        <article className="rounded-xl border border-neutral-200 bg-white p-5">
          <h2 className="text-xl font-semibold">{text('aboutAuthor', 'About the Author')}</h2>
          <div className="mt-3 flex items-center gap-3">
            <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100" alt="Author avatar" className="h-12 w-12 rounded-full object-cover" />
            <p className="text-sm text-neutral-700">{text('authorBioSnippet', 'Award-winning author focused on modern historical narratives.')}</p>
          </div>
        </article>

        <article className="rounded-xl border border-neutral-200 bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold">{text('ratingsReviews', 'Ratings & Reviews')}</h2>
            <button className="rounded-md bg-brand-600 px-3 py-2 text-sm font-semibold text-white" onClick={() => setOpenReview(true)}>
              {text('writeReview', 'Write a Review')}
            </button>
          </div>
          <div className="space-y-3">
            {Array.from({ length: 3 }, (_, i) => (
              <article key={i} className="rounded-lg border border-neutral-100 p-3">
                <div className="flex items-center justify-between">
                  <p className="font-medium">User {i + 1}</p>
                  <p className="text-xs text-neutral-500">2026-03-11</p>
                </div>
                <p className="mt-2 text-sm text-neutral-700">{text('reviewSample', 'Great pacing and excellent narrative depth.')}</p>
              </article>
            ))}
          </div>
        </article>

        <section>
          <h2 className="mb-3 text-xl font-semibold">{text('youMayAlsoLike', 'You May Also Like')}</h2>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 3 }, (_, i) => (
              <BookCard
                key={i}
                variant="grid"
                title={`Related ${i + 1}`}
                author="Author"
                genre="Fiction"
                rating={4.2}
                reviewCount={58}
                coverUrl="https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500"
                status="available"
              />
            ))}
          </div>
        </section>
      </section>

      <aside className="sticky top-24 h-fit rounded-xl border border-neutral-200 bg-white p-4">
        <img src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500" alt="Book cover" className="mx-auto h-[280px] w-[200px] rounded object-cover" />
        <div className="mt-4 space-y-2">
          <StatusBadge label={text('available', 'Available')} variant="success" />
          <button className="w-full rounded-md bg-brand-600 px-4 py-3 text-sm font-semibold text-white">{text('borrowNow', 'Borrow Now')}</button>
          <button className="w-full rounded-md border border-neutral-200 px-4 py-3 text-sm font-semibold">{text('chooseDates', 'Choose Dates')}</button>
          <p className="text-sm text-neutral-600">{text('copiesAvailable', 'Copies available')}: 5</p>
          <p className="text-sm text-neutral-600">ISBN: 978-1234567890</p>
        </div>
      </aside>

      <AppDialog open={openReview} onClose={() => setOpenReview(false)} title={text('writeReview', 'Write a Review')}>
        <div className="space-y-3">
          <FormInput label={text('yourRating', 'Your Rating')} placeholder="1-5" />
          <TextAreaField
            label={text('reviewText', 'Review text')}
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            maxChars={1000}
          />
          <button className="rounded-md bg-brand-600 px-4 py-2 text-sm font-semibold text-white">{text('submit', 'Submit')}</button>
        </div>
      </AppDialog>
    </div>
  );
}
