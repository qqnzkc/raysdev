'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { trackPageView } from '@/lib/analytics';

/**
 * Яндекс.Метрика. Загружается только при заданном NEXT_PUBLIC_METRIKA_ID.
 * Стандартный подход Яндекса: очередь вызовов + асинхронная загрузка скрипта.
 * Событийные цели см. src/lib/analytics.ts.
 */
export function Metrika() {
  const id = process.env.NEXT_PUBLIC_METRIKA_ID;
  const pathname = usePathname();

  useEffect(() => {
    if (!id) return;
    if (document.querySelector('script[data-raysdev="metrika"]')) return;

    type YmFn = {
      (id: number, type: string, ...args: unknown[]): void;
      a?: unknown[][];
      l?: number;
    };

    const ym: YmFn =
      (window.ym as YmFn) ||
      function (counterId: number, type: string, ...args: unknown[]) {
        (ym.a = ym.a || []).push([counterId, type, ...args]);
      };
    ym.l = Date.now();
    window.ym = ym as Window['ym'];

    ym(Number(id), 'init', {
      clickmap: true,
      trackLinks: true,
      accurateTrackBounce: true,
      webvisor: true,
    });

    const script = document.createElement('script');
    script.src = 'https://mc.yandex.ru/metrika/tag.js';
    script.async = true;
    script.setAttribute('data-raysdev', 'metrika');
    document.head.appendChild(script);
  }, [id]);

  useEffect(() => {
    if (!id || !pathname) return;
    trackPageView(pathname);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  if (!id) return null;

  return (
    <noscript>
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`https://mc.yandex.ru/watch/${id}`} style={{ position: 'absolute', left: '-9999px' }} alt="" />
      </div>
    </noscript>
  );
}
