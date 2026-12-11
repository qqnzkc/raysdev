'use client';

/**
 * Интеграция с Яндекс.Метрикой.
 * ID задаётся через NEXT_PUBLIC_METRIKA_ID — пока переменная пуста,
 * скрипт не загружается и события никуда не отправляются.
 *
 * Цели (настраиваются в Метрике с такими же именами):
 *  form_open      — открытие формы заявки
 *  form_submit    — отправка формы (без учёта успеха)
 *  lead_success   — успешная заявка (конверсия)
 *  telegram_click — нажатие кнопки Telegram
 *  order_click    — нажатие кнопки заказа / «Обсудить проект»
 *  services_view  — просмотр страницы услуг
 */

declare global {
  interface Window {
    ym?: (id: number, type: string, ...args: unknown[]) => void;
    Ya?: { Metrika2?: unknown };
  }
}

export function trackEvent(goal: string, params?: Record<string, string | number | boolean>) {
  try {
    const id = process.env.NEXT_PUBLIC_METRIKA_ID;
    if (!id || typeof window === 'undefined' || !window.ym) return;
    window.ym(Number(id), 'reachGoal', goal, params);
  } catch {
    /* аналитика не должна ломать интерфейс */
  }
}

export function trackPageView(url: string) {
  try {
    const id = process.env.NEXT_PUBLIC_METRIKA_ID;
    if (!id || typeof window === 'undefined' || !window.ym) return;
    window.ym(Number(id), 'hit', url);
  } catch {
    /* no-op */
  }
}
