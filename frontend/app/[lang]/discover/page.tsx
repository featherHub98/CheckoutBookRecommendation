'use client';

import { BookCard, Chip } from '@/components';
import { useText } from '@/lib/useText';
import { useState } from 'react';

const tabs = ['trending', 'newArrivals', 'topRated', 'editorsPicks', 'byGenre'] as const;

export default function DiscoverPage() {
  const { text } = useText();
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>('trending');

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-3xl font-bold text-neutral-900">{text('discoverTitle', 'Discover')}</h1>
      <div className="mt-4 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`rounded-md px-4 py-2 text-sm ${activeTab === tab ? 'bg-brand-600 text-white' : 'bg-neutral-100 text-neutral-700'}`}
            onClick={() => setActiveTab(tab)}
          >
            {text(tab, tab)}
          </button>
        ))}
      </div>

      {activeTab === 'trending' ? (
        <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
          <BookCard
            variant="hero"
            title={text('hotThisWeek', 'Hot This Week')}
            author="Editorial"
            genre="Trending"
            rating={4.9}
            reviewCount={931}
            coverUrl="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1200"
            status="available"
          />
          <ol className="space-y-2 rounded-xl border border-neutral-200 bg-white p-4">
            {Array.from({ length: 10 }, (_, i) => (
              <li key={i} className="flex items-center justify-between border-b border-neutral-100 py-2 text-sm">
                <span>#{i + 1} {text('sampleTitle', 'Sample title')}</span>
                <span className="text-neutral-500">{100 - i}</span>
              </li>
            ))}
          </ol>
        </div>
      ) : null}

      {activeTab === 'byGenre' ? (
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {['Fiction', 'Fantasy', 'Science', 'History', 'Art', 'Poetry', 'Drama', 'Business'].map((genre) => (
            <div key={genre} className="rounded-xl border border-neutral-200 bg-gradient-to-br from-brand-50 to-white p-4">
              <Chip label={genre} variant="outline" />
              <p className="mt-3 text-sm text-neutral-600">{text('genreSpotlight', 'Genre spotlight')}</p>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
