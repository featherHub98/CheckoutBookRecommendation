'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Bars3Icon, BellIcon, MagnifyingGlassIcon, UserCircleIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';
import { useUiStore } from '@/lib/store/ui-store';
import { useLocale } from 'next-intl';
import { ToastStack } from '@/components/ui/ToastStack';
import { useText } from '@/lib/useText';
import { SearchOverlay } from '@/components/ui/SearchOverlay';

export function AppNavbar() {
  const { text } = useText();
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const { openSearch } = useUiStore();

  const links = [
    { href: `/${locale}`, label: text('home', 'Home') },
    { href: `/${locale}/books`, label: text('books', 'Books') },
    { href: `/${locale}/discover`, label: text('discover', 'Discover') },
    { href: `/${locale}/recommendations`, label: text('recommendations', 'Recommendations') },
  ];

  const switchLocale = (next: string) => {
    const stripped = pathname.replace(/^\/(en|fr|ar)/, '');
    localStorage.setItem('lib_locale', next);
    router.push(`/${next}${stripped || ''}`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex h-14 items-center justify-between gap-3 px-4 lg:h-16 lg:max-w-7xl lg:px-6">
        <div className="flex items-center gap-2 lg:hidden">
          <button className="focus-visible-ring rounded-md p-2" onClick={() => setOpen((p) => !p)}>
            <Bars3Icon className="h-5 w-5" />
          </button>
        </div>

        <Link href={`/${locale}`} className="font-bold text-brand-700">LibroFlow</Link>

        <button
          className="focus-visible-ring hidden h-10 flex-1 items-center rounded-lg border border-neutral-200 px-3 text-start text-sm text-neutral-500 lg:flex"
          onClick={openSearch}
          aria-label={text('search', 'Search')}
        >
          <MagnifyingGlassIcon className="me-2 h-4 w-4" />
          {text('search', 'Search')}
        </button>

        <nav className="hidden items-center gap-4 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`border-b-2 pb-1 text-sm ${pathname === link.href ? 'border-brand-600 text-brand-600' : 'border-transparent text-neutral-700'}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <button className="focus-visible-ring rounded-md p-2 lg:hidden" onClick={openSearch}>
            <MagnifyingGlassIcon className="h-5 w-5" />
          </button>
          <select
            className="rounded-md border border-neutral-200 bg-white px-2 py-1 text-xs"
            value={locale}
            aria-label={text('language', 'Language')}
            onChange={(e) => switchLocale(e.target.value)}
          >
            <option value="en">EN</option>
            <option value="fr">FR</option>
            <option value="ar">AR</option>
          </select>
          <Link className="focus-visible-ring rounded-md p-2" href={`/${locale}/notifications`} aria-label={text('notifications', 'Notifications')}>
            <BellIcon className="h-5 w-5" />
          </Link>
          <Link className="focus-visible-ring rounded-md p-2" href={`/${locale}/login`} aria-label={text('account', 'Account')}>
            <UserCircleIcon className="h-6 w-6" />
          </Link>
        </div>
      </div>

      {open ? (
        <div className="border-t border-neutral-200 bg-white p-3 lg:hidden">
          <div className="flex flex-col gap-2">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="rounded-md px-2 py-2 text-sm text-neutral-700">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}

      <SearchOverlay />
      <ToastStack rtl={locale === 'ar'} />
    </header>
  );
}
