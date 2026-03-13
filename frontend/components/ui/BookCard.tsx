import { HeartIcon as HeartOutline, StarIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolid } from '@heroicons/react/24/solid';
import clsx from 'clsx';
import { StatusBadge } from './StatusBadge';

type CardVariant = 'grid' | 'list' | 'hero';

type BookStatus = 'available' | 'checked_out' | 'reserved' | 'ebook' | 'unavailable';

interface BookCardProps {
  variant: CardVariant;
  title: string;
  author: string;
  genre: string;
  rating: number;
  reviewCount: number;
  coverUrl: string;
  status: BookStatus;
  wishlisted?: boolean;
  onWishlist?: () => void;
  onBorrow?: () => void;
}

const statusMap: Record<BookStatus, { label: string; variant: 'success' | 'warning' | 'info' | 'neutral' }> = {
  available: { label: 'Available', variant: 'success' },
  checked_out: { label: 'Checked Out', variant: 'warning' },
  reserved: { label: 'Reserved', variant: 'info' },
  ebook: { label: 'Ebook', variant: 'info' },
  unavailable: { label: 'Unavailable', variant: 'neutral' },
};

export function BookCard({
  variant,
  title,
  author,
  genre,
  rating,
  reviewCount,
  coverUrl,
  status,
  wishlisted,
  onWishlist,
  onBorrow,
}: BookCardProps) {
  if (variant === 'hero') {
    return (
      <article className="relative overflow-hidden rounded-2xl shadow-lg">
        <img src={coverUrl} alt={`${title} by ${author} book cover`} className="h-80 w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 to-transparent p-6 text-white">
          <StatusBadge label={statusMap[status].label} variant={statusMap[status].variant} />
          <h3 className="mt-3 text-2xl font-bold">{title}</h3>
          <p className="text-sm opacity-90">{author}</p>
          <div className="mt-4 flex gap-2">
            <button className="rounded-md bg-brand-600 px-4 py-2 text-sm font-semibold">Borrow</button>
            <button className="rounded-md bg-white/20 px-4 py-2 text-sm font-semibold">Details</button>
          </div>
        </div>
      </article>
    );
  }

  if (variant === 'list') {
    return (
      <article className="grid grid-cols-[60px_1fr_auto_auto_auto] items-center gap-4 rounded-xl border border-neutral-200 bg-white p-3 shadow-sm">
        <img src={coverUrl} alt={`${title} by ${author} book cover`} className="h-20 w-[60px] rounded object-cover" />
        <div>
          <h3 className="text-base font-bold text-neutral-900">{title}</h3>
          <p className="text-sm text-neutral-500">{author}</p>
          <span className="mt-1 inline-block rounded-full bg-brand-50 px-2 py-0.5 text-xs text-brand-700">{genre}</span>
        </div>
        <StatusBadge label={statusMap[status].label} variant={statusMap[status].variant} />
        <p className="text-sm text-neutral-700">{rating.toFixed(1)} ({reviewCount})</p>
        <div className="flex items-center gap-2">
          <button className="focus-visible-ring rounded-md border border-neutral-200 p-2" onClick={onWishlist}>
            {wishlisted ? <HeartSolid className="h-5 w-5 text-error-500" /> : <HeartOutline className="h-5 w-5 text-neutral-400" />}
          </button>
          <button className="rounded-md bg-brand-600 px-3 py-2 text-sm font-semibold text-white" onClick={onBorrow}>
            Borrow
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="rounded-xl border border-neutral-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
      <img src={coverUrl} alt={`${title} by ${author} book cover`} className="h-[200px] w-full rounded-t-xl object-cover" />
      <div className="space-y-2 p-4">
        <span className="inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">{genre}</span>
        <h3 className="text-lg font-bold text-neutral-900">{title}</h3>
        <p className="text-sm text-neutral-500">{author}</p>
        <div className="flex items-center gap-1 text-sm text-neutral-700">
          <StarIcon className="h-4 w-4" />
          <span>{rating.toFixed(1)}</span>
          <span>({reviewCount})</span>
        </div>
        <div className="flex items-center justify-between">
          <StatusBadge label={statusMap[status].label} variant={statusMap[status].variant} />
          <div className="flex items-center gap-2">
            <button
              className={clsx('rounded-md p-2 transition-colors', wishlisted ? 'text-error-500' : 'text-neutral-400')}
              onClick={onWishlist}
            >
              {wishlisted ? <HeartSolid className="h-5 w-5" /> : <HeartOutline className="h-5 w-5" />}
            </button>
            <button className="rounded-md bg-brand-600 px-3 py-2 text-sm font-semibold text-white" onClick={onBorrow}>
              Borrow
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
