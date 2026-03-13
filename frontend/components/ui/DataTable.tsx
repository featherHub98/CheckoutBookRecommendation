import { ArrowDownIcon, ArrowUpIcon, ArrowsUpDownIcon, PencilSquareIcon, TrashIcon } from '@heroicons/react/24/outline';

export interface TableRow {
  id: string;
  cover: string;
  title: string;
  author: string;
  genre: string;
  status: string;
}

interface DataTableProps {
  rows: TableRow[];
  selected: string[];
  onToggle: (id: string) => void;
  onToggleAll: () => void;
}

export function DataTable({ rows, selected, onToggle, onToggleAll }: DataTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-neutral-200 shadow-sm">
      <table className="w-full">
        <thead className="h-12 border-b-2 border-neutral-200 bg-neutral-50 text-sm font-semibold uppercase tracking-wide">
          <tr>
            <th className="px-4 py-3 text-start">
              <input type="checkbox" checked={rows.length > 0 && selected.length === rows.length} onChange={onToggleAll} />
            </th>
            <th className="px-4 py-3 text-start">Cover</th>
            <th className="px-4 py-3 text-start">
              <span className="inline-flex items-center gap-1">Title/Author <ArrowsUpDownIcon className="h-4 w-4" /></span>
            </th>
            <th className="px-4 py-3 text-start">Genre</th>
            <th className="px-4 py-3 text-start">
              <span className="inline-flex items-center gap-1">Status <ArrowUpIcon className="h-4 w-4" /> <ArrowDownIcon className="h-4 w-4" /></span>
            </th>
            <th className="px-4 py-3 text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const rowSelected = selected.includes(row.id);
            return (
              <tr
                key={row.id}
                className={`h-16 border-b border-neutral-100 hover:bg-neutral-50 ${rowSelected ? 'border-s-2 border-brand-600 bg-brand-50' : ''}`}
              >
                <td className="px-4 py-3">
                  <input type="checkbox" checked={rowSelected} onChange={() => onToggle(row.id)} />
                </td>
                <td className="px-4 py-3">
                  <img src={row.cover} alt={`${row.title} by ${row.author} book cover`} className="h-12 w-10 rounded object-cover" />
                </td>
                <td className="px-4 py-3">
                  <p className="font-semibold text-neutral-900">{row.title}</p>
                  <p className="text-sm text-neutral-500">{row.author}</p>
                </td>
                <td className="px-4 py-3">{row.genre}</td>
                <td className="px-4 py-3">{row.status}</td>
                <td className="px-4 py-3 text-end">
                  <div className="inline-flex items-center gap-1">
                    <button className="focus-visible-ring rounded-md p-2"><PencilSquareIcon className="h-5 w-5" /></button>
                    <button className="focus-visible-ring rounded-md p-2 text-error-500"><TrashIcon className="h-5 w-5" /></button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
