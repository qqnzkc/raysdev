/** Простой объединитель классов без внешних зависимостей. */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

/** Форматирование цены с неразрывным пробелом. */
export function formatPrice(value: number): string {
  return value.toLocaleString('ru-RU').replace(/\s/g, '\u00A0') + '\u00A0₽';
}
