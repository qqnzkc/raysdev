import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

const routes = [
  { path: '/', priority: 1, changefreq: 'weekly' },
  { path: '/uslugi', priority: 0.9, changefreq: 'weekly' },
  { path: '/uslugi/sozdanie-sajtov', priority: 0.9, changefreq: 'monthly' },
  { path: '/uslugi/lending', priority: 0.9, changefreq: 'monthly' },
  { path: '/uslugi/telegram-bots', priority: 0.8, changefreq: 'monthly' },
  { path: '/uslugi/mini-apps', priority: 0.8, changefreq: 'monthly' },
  { path: '/uslugi/avtomatizaciya', priority: 0.8, changefreq: 'monthly' },
  { path: '/portfolio', priority: 0.7, changefreq: 'monthly' },
  { path: '/faq', priority: 0.6, changefreq: 'monthly' },
  { path: '/kontakty', priority: 0.8, changefreq: 'monthly' },
  { path: '/privacy', priority: 0.3, changefreq: 'yearly' },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${SITE.url.replace(/\/$/, '')}${route.path}`,
    lastModified,
    changeFrequency: route.changefreq,
    priority: route.priority,
  }));
}
