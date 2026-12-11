import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/manrope';
import '@fontsource-variable/unbounded';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Metrika } from '@/components/Metrika';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'RAYSDEV — создание сайтов под ключ от 5 000 ₽ | Digital-студия',
    template: '%s | RAYSDEV',
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    'создание сайтов под ключ',
    'заказать лендинг',
    'создание сайта для бизнеса',
    'разработка сайта недорого',
    'landing page от 5000 рублей',
    'разработка telegram ботов',
  ],
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    url: SITE.url,
    siteName: SITE.name,
    title: 'RAYSDEV — создание сайтов под ключ от 5 000 ₽',
    description:
      'Создаём сайты, Telegram-решения и инструменты автоматизации для бизнеса. От идеи до готового продукта.',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'RAYSDEV — digital-студия' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RAYSDEV — создание сайтов под ключ от 5 000 ₽',
    description: 'Сайты, Telegram-решения и автоматизация для бизнеса.',
    images: ['/og.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/favicon.svg' }],
  },
  manifest: '/site.webmanifest',
  verification: {
    // Добавьте коды подтверждения Яндекс.Вебмастера/Google при наличии:
    // yandex: '...',
    // google: '...',
  },
};

export const viewport: Viewport = {
  themeColor: '#08090C',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <Metrika />
        <Header />
        <main id="main" className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
