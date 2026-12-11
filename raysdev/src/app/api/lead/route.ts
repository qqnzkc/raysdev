import { NextRequest, NextResponse } from 'next/server';
import { BUDGET_OPTIONS, PROJECT_TYPES } from '@/lib/site';

/**
 * POST /api/lead — приём заявки с формы и отправка в Telegram.
 *
 * Токен бота хранится ТОЛЬКО в серверной переменной окружения TELEGRAM_BOT_TOKEN.
 * Пока токен не настроен, включите TELEGRAM_DRY_RUN=true — сервер будет принимать,
 * валидировать заявки и отвечать успехом, записывая их в лог (без отправки в Telegram).
 * См. README.md → «Настройка формы заявок».
 */

const MAX_LENGTHS = { name: 100, contact: 120, message: 3000, projectType: 60, budget: 40 } as const;

// Простейший in-memory rate limit: не более 5 заявок с IP за 10 минут.
const rateStore = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;

function checkRate(ip: string): boolean {
  const now = Date.now();
  const entry = rateStore.get(ip);
  if (!entry || entry.resetAt < now) {
    rateStore.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  entry.count += 1;
  return entry.count <= RATE_LIMIT;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';

  if (!checkRate(ip)) {
    return NextResponse.json(
      { ok: false, message: 'Слишком много запросов. Пожалуйста, попробуйте позже.' },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: 'Некорректный запрос.' }, { status: 400 });
  }

  // Honeypot: если поле заполнено — это бот, молча принимаем.
  if (typeof body.company === 'string' && body.company.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const contact = typeof body.contact === 'string' ? body.contact.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const projectType = typeof body.projectType === 'string' ? body.projectType.trim() : '';
  const budget = typeof body.budget === 'string' ? body.budget.trim() : '';
  const consent = body.consent === true;

  const errors: string[] = [];
  if (name.length < 2 || name.length > MAX_LENGTHS.name) errors.push('имя');
  if (contact.length < 5 || contact.length > MAX_LENGTHS.contact) errors.push('контакт');
  if (message.length < 10 || message.length > MAX_LENGTHS.message) errors.push('описание задачи');
  if (projectType.length > MAX_LENGTHS.projectType) errors.push('тип проекта');
  if (budget.length > MAX_LENGTHS.budget) errors.push('бюджет');
  if (!consent) errors.push('согласие на обработку персональных данных');

  if (errors.length > 0) {
    return NextResponse.json(
      { ok: false, message: `Проверьте заполнение полей: ${errors.join(', ')}.` },
      { status: 400 },
    );
  }

  const safeProjectType = (PROJECT_TYPES as readonly string[]).includes(projectType) ? projectType : 'Другое';
  const safeBudget = (BUDGET_OPTIONS as readonly string[]).includes(budget) ? budget : 'Не указан';

  const text = [
    '🚀 Новая заявка с сайта RAYSDEV',
    '',
    `👤 Имя: ${escapeHtml(name)}`,
    `📱 Контакт: ${escapeHtml(contact)}`,
    `🎯 Тип проекта: ${escapeHtml(safeProjectType)}`,
    `💰 Бюджет: ${escapeHtml(safeBudget)}`,
    '',
    '📝 Задача:',
    escapeHtml(message),
  ].join('\n');

  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  const dryRun = process.env.TELEGRAM_DRY_RUN?.trim().toLowerCase() === 'true';

  // Режим dry-run: заявка принимается и логируется, но не отправляется.
  if (dryRun) {
    console.info('[leads:dry-run] Заявка принята (Telegram-доставка отключена):\n' + text);
    return NextResponse.json({ ok: true, channel: 'dry-run' });
  }

  if (!token || !chatId) {
    return NextResponse.json(
      {
        ok: false,
        message:
          'Форма временно не принимает заявки: сервер отправки не настроен. Напишите нам напрямую в Telegram.',
      },
      { status: 503 },
    );
  }

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(12_000),
    });

    if (!res.ok) {
      console.error('[leads] Telegram API error:', res.status, await res.text().catch(() => ''));
      return NextResponse.json(
        { ok: false, message: 'Не удалось отправить заявку. Попробуйте позже или напишите в Telegram.' },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, channel: 'telegram' });
  } catch (error) {
    console.error('[leads] Send failed:', error);
    return NextResponse.json(
      { ok: false, message: 'Сервис отправки временно недоступен. Напишите нам в Telegram.' },
      { status: 502 },
    );
  }
}

// Остальные методы не поддерживаются.
export async function GET() {
  return NextResponse.json({ ok: false, message: 'Method not allowed' }, { status: 405 });
}
