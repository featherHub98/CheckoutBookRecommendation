import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  const numbers = Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1);
  return (
    <nav className="flex items-center justify-center gap-2" aria-label="pagination">
      <button
        className="h-9 w-9 rounded-md border border-neutral-200 hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-40"
        onClick={() => onPageChange(Math.max(1, page - 1))}
        disabled={page === 1}
      >
        <ChevronLeftIcon className="mx-auto h-4 w-4" />
      </button>
      {numbers.map((n) => (
        <button
          key={n}
          className={`h-9 w-9 rounded-md text-sm ${n === page ? 'bg-brand-600 text-white' : 'border border-neutral-200 hover:bg-neutral-100'}`}
          onClick={() => onPageChange(n)}
        >
          {n}
        </button>
      ))}
      <button
        className="h-9 w-9 rounded-md border border-neutral-200 hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-40"
        onClick={() => onPageChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
      >
        <ChevronRightIcon className="mx-auto h-4 w-4" />
      </button>
    </nav>
  );
}
