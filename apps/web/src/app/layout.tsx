import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: '2027 Calendar Planner | iOS & Printable Digital Edition',
  description:
    'Minimalist 2027 Japanese Digital Calendar Planner for iPad, iPhone, and GoodNotes with PayPay checkout.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="bg-stone-50 text-stone-900 antialiased min-h-screen flex flex-col">
        <header className="border-b border-stone-200 bg-white sticky top-0 z-30 no-print">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
            <Link href="/" className="font-semibold tracking-tight text-lg flex items-center gap-2">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-rose-600" />
              <span>2027 PLANNER STUDIO</span>
            </Link>
            <nav className="flex items-center gap-6 text-sm font-medium text-stone-600">
              <Link href="/" className="hover:text-stone-950 transition">
                Storefront
              </Link>
              <Link href="/planner" className="hover:text-stone-950 transition">
                2027 Live Demo
              </Link>
              <Link href="/legal/tokushoho" className="hover:text-stone-950 transition">
                特定商取引法に基づく表記
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-stone-200 bg-white py-8 text-xs text-stone-500 no-print">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row justify-between gap-4">
            <p>© 2027 Planner Studio. Ephemeral 48h order storage — zero permanent customer DB.</p>
            <div className="flex gap-4">
              <Link href="/planner" className="underline hover:text-stone-800">
                2027 Interactive Calendar
              </Link>
              <Link href="/legal/tokushoho" className="underline hover:text-stone-800">
                特定商取引法に基づく表記
              </Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
