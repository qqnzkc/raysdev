'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Loader2, Send, ShieldCheck, TriangleAlert } from 'lucide-react';
import { BUDGET_OPTIONS, PROJECT_TYPES, SITE } from '@/lib/site';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

type FieldErrors = Partial<Record<'name' | 'contact' | 'message' | 'consent', string>>;

type Status = 'idle' | 'loading' | 'success' | 'error';

const initialForm = {
  name: '',
  contact: '',
  projectType: PROJECT_TYPES[0] as string,
  budget: BUDGET_OPTIONS[1] as string,
  message: '',
  consent: false,
  company: '', // honeypot
};

export function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState<string | null>(null);
  const openedTracked = useRef(false);

  const set = (key: keyof typeof initialForm, value: string | boolean) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
    if (status === 'error') {
      setStatus('idle');
      setServerError(null);
    }
  };

  const onFirstFocus = () => {
    if (!openedTracked.current) {
      openedTracked.current = true;
      trackEvent('form_open');
    }
  };

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (form.name.trim().length < 2) next.name = 'Укажите имя (минимум 2 символа)';
    if (form.contact.trim().length < 5) next.contact = 'Укажите Telegram или телефон для связи';
    if (form.message.trim().length < 10) next.message = 'Опишите задачу подробнее (минимум 10 символов)';
    if (!form.consent) next.consent = 'Необходимо согласие на обработку персональных данных';
    return next;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setStatus('loading');
    setServerError(null);
    trackEvent('form_submit', { projectType: form.projectType, budget: form.budget });

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          contact: form.contact.trim(),
          projectType: form.projectType,
          budget: form.budget,
          message: form.message.trim(),
          consent: form.consent,
          company: form.company,
        }),
      });

      const data = (await res.json().catch(() => null)) as { ok?: boolean; message?: string } | null;

      if (res.ok && data?.ok) {
        setStatus('success');
        trackEvent('lead_success', { projectType: form.projectType, budget: form.budget });
        setForm(initialForm);
        return;
      }

      setStatus('error');
      setServerError(data?.message ?? 'Не удалось отправить заявку. Попробуйте ещё раз или напишите в Telegram.');
    } catch {
      setStatus('error');
      setServerError('Ошибка сети. Проверьте подключение и попробуйте ещё раз.');
    }
  };

  return (
    <div className="relative">
      <div className="card relative overflow-hidden p-7 sm:p-9">
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-accent/[0.14] blur-[90px]"
          aria-hidden="true"
        />

        <AnimatePresence mode="wait">
          {status === 'success' ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative py-10 text-center"
              role="status"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/15 text-accent-light">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="mt-6 text-display-3">Заявка отправлена</h3>
              <p className="mx-auto mt-4 max-w-md text-[1.02rem] leading-relaxed text-mist-dim">
                Спасибо! Мы получили вашу заявку и свяжемся с вами в ближайшее время, чтобы обсудить детали.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href={SITE.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('telegram_click', { place: 'form_success' })}
                  className="btn-secondary btn-md"
                >
                  <Send className="h-[18px] w-[18px]" />
                  Написать в Telegram
                </a>
                <button type="button" onClick={() => setStatus('idle')} className="btn-ghost btn-md">
                  Отправить ещё одну заявку
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={false}
              exit={{ opacity: 0 }}
              onSubmit={onSubmit}
              noValidate
              className="relative"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="lead-name" className="label">
                    Имя *
                  </label>
                  <input
                    id="lead-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Как к вам обращаться"
                    className={cn('input', errors.name && 'border-red-400/60')}
                    value={form.name}
                    onChange={(e) => set('name', e.target.value)}
                    onFocus={onFirstFocus}
                    disabled={status === 'loading'}
                  />
                  {errors.name && <p className="mt-2 text-[0.85rem] text-red-300">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="lead-contact" className="label">
                    Telegram или телефон *
                  </label>
                  <input
                    id="lead-contact"
                    name="contact"
                    type="text"
                    autoComplete="tel"
                    placeholder="@username или +7 ..."
                    className={cn('input', errors.contact && 'border-red-400/60')}
                    value={form.contact}
                    onChange={(e) => set('contact', e.target.value)}
                    onFocus={onFirstFocus}
                    disabled={status === 'loading'}
                  />
                  {errors.contact && <p className="mt-2 text-[0.85rem] text-red-300">{errors.contact}</p>}
                </div>

                <div>
                  <label htmlFor="lead-type" className="label">
                    Тип проекта
                  </label>
                  <select
                    id="lead-type"
                    name="projectType"
                    className="input appearance-none"
                    value={form.projectType}
                    onChange={(e) => set('projectType', e.target.value)}
                    onFocus={onFirstFocus}
                    disabled={status === 'loading'}
                  >
                    {PROJECT_TYPES.map((t) => (
                      <option key={t} value={t} className="bg-ink-850">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="lead-budget" className="label">
                    Примерный бюджет
                  </label>
                  <select
                    id="lead-budget"
                    name="budget"
                    className="input appearance-none"
                    value={form.budget}
                    onChange={(e) => set('budget', e.target.value)}
                    onFocus={onFirstFocus}
                    disabled={status === 'loading'}
                  >
                    {BUDGET_OPTIONS.map((b) => (
                      <option key={b} value={b} className="bg-ink-850">
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="lead-message" className="label">
                  Описание задачи *
                </label>
                <textarea
                  id="lead-message"
                  name="message"
                  rows={5}
                  placeholder="Расскажите о проекте: цели, пожелания, ссылки на референсы..."
                  className={cn('input resize-y', errors.message && 'border-red-400/60')}
                  value={form.message}
                  onChange={(e) => set('message', e.target.value)}
                  onFocus={onFirstFocus}
                  disabled={status === 'loading'}
                />
                {errors.message && <p className="mt-2 text-[0.85rem] text-red-300">{errors.message}</p>}
              </div>

              {/* Honeypot от спам-ботов */}
              <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                <label htmlFor="lead-company">Компания</label>
                <input
                  id="lead-company"
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.company}
                  onChange={(e) => set('company', e.target.value)}
                />
              </div>

              <div className="mt-6">
                <label className="flex cursor-pointer items-start gap-3" htmlFor="lead-consent">
                  <input
                    id="lead-consent"
                    name="consent"
                    type="checkbox"
                    className="mt-1 h-[18px] w-[18px] shrink-0 cursor-pointer appearance-none rounded-md border border-white/20 bg-ink-900 transition-colors checked:border-accent checked:bg-accent"
                    checked={form.consent}
                    onChange={(e) => set('consent', e.target.checked)}
                    onFocus={onFirstFocus}
                    disabled={status === 'loading'}
                  />
                  <span className="text-[0.9rem] leading-relaxed text-mist-dim">
                    Я даю{' '}
                    <Link href="/privacy#consent" className="text-accent-light underline underline-offset-2 hover:text-accent">
                      согласие
                    </Link>{' '}
                    на обработку персональных данных в соответствии с{' '}
                    <Link href="/privacy" className="text-accent-light underline underline-offset-2 hover:text-accent">
                      политикой конфиденциальности
                    </Link>
                    .
                  </span>
                </label>
                {errors.consent && <p className="mt-2 text-[0.85rem] text-red-300">{errors.consent}</p>}
              </div>

              <AnimatePresence>
                {status === 'error' && serverError && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-5 flex items-start gap-3 rounded-2xl border border-red-400/25 bg-red-400/[0.08] px-4 py-3.5"
                    role="alert"
                  >
                    <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-300" />
                    <p className="text-[0.92rem] leading-relaxed text-red-200">{serverError}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button type="submit" disabled={status === 'loading'} className="btn-primary btn-lg">
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Отправляем...
                    </>
                  ) : (
                    <>
                      Отправить заявку
                      <ArrowRight className="h-5 w-5" />
                    </>
                  )}
                </button>
                <a
                  href={SITE.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('telegram_click', { place: 'form' })}
                  className="btn-secondary btn-lg"
                >
                  <Send className="h-5 w-5" />
                  Написать в Telegram
                </a>
              </div>

              <p className="mt-5 flex items-center gap-2 text-[0.84rem] text-mist-faint">
                <ShieldCheck className="h-4 w-4" />
                Данные используются только для связи по вашей заявке и не передаются третьим лицам.
              </p>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
