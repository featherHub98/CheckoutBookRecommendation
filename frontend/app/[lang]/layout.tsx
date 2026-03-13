import '../globals.css';
import ThemeRegistry from '../ThemeRegistry';
import Providers from '../providers';
import { notFound } from 'next/navigation';
import { locales, isRtlLocale } from '@/lib/locale';
import { AppNavbar } from '@/components/layout/AppNavbar';

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  if (!locales.includes(lang as (typeof locales)[number])) {
    notFound();
  }

  const messages = (await import(`@/dictionaries/${lang}.json`)).default as Record<string, unknown>;
  const direction = isRtlLocale(lang) ? 'rtl' : 'ltr';

  return (
    <html lang={lang} dir={direction}>
      <body>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <ThemeRegistry direction={direction}>
          <Providers locale={lang} messages={messages}>
            <AppNavbar />
            <main id="main-content" className="min-h-screen">{children}</main>
          </Providers>
        </ThemeRegistry>
      </body>
    </html>
  );
}