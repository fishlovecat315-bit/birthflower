import { NavBar } from '@/components/layout/NavBar';
import { Footer } from '@/components/layout/Footer';
import { SUPPORTED_LOCALES, type Locale } from '@/lib/i18n';

export default async function LangLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  const locale: Locale = SUPPORTED_LOCALES.includes(lang as Locale)
    ? (lang as Locale)
    : 'en';

  return (
    <>
      <NavBar />
      <main className="flex-1">{children}</main>
      <Footer locale={locale} />
    </>
  );
}
