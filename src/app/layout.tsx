import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Давид Арутюнян — Футбольный тренер | Сочи',
  description: 'Персональное портфолио футбольного тренера Давида Арутюняна. 10 лет опыта в футболе, обучение детей от 6 лет в Сочи.',
  keywords: ['футбольный тренер', 'Сочи', 'обучение футболу', 'детский футбол', 'трнер для детей'],
  authors: [{ name: 'Давид Арутюнян' }],
  openGraph: {
    title: 'Давид Арутюнян — Футбольный тренер',
    description: 'Персональное портфолио футбольного тренера Давида Арутюняна.',
    type: 'website',
    locale: 'ru_RU',
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: '',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body className="antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
