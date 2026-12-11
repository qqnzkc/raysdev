import type { Metadata } from 'next';
import { Mail, MapPin, MessageCircle, Phone, Send, Clock } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { ContactForm } from '@/components/ContactForm';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { LEGAL, SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Контакты — обсудить проект сайта или автоматизации',
  description:
    'Свяжитесь с RAYSDEV: заявка на сайте, Telegram, e-mail. Обсудим задачу, предложим решение и рассчитаем стоимость создания сайта, бота или автоматизации.',
  alternates: { canonical: '/kontakty' },
  openGraph: {
    title: 'Контакты RAYSDEV — обсудить проект',
    description: 'Оставьте заявку или напишите в Telegram. Отвечаем лично и по делу.',
    url: '/kontakty',
  },
};

const contacts = [
  {
    icon: Send,
    label: 'Telegram',
    value: SITE.telegram.replace('https://t.me/', '@'),
    href: SITE.telegram,
    meta: 'Предпочтительный канал связи',
    external: true,
  },
  {
    icon: Mail,
    label: 'Электронная почта',
    value: SITE.email,
    href: `mailto:${SITE.email}`,
    meta: 'Для подробных ТЗ и документов',
    external: false,
  },
  ...(SITE.phone
    ? [
        {
          icon: Phone,
          label: 'Телефон',
          value: SITE.phone,
          href: `tel:${SITE.phone.replace(/[^\d+]/g, '')}`,
          meta: 'Звонки и мессенджеры',
          external: false,
        },
      ]
    : []),
  {
    icon: MapPin,
    label: 'География работы',
    value: 'Россия · удалённо',
    href: null,
    meta: 'Работаем с клиентами по всей стране',
    external: false,
  },
  {
    icon: Clock,
    label: 'Время ответа',
    value: 'Обычно — в течение дня',
    href: null,
    meta: 'Пн–Пт, по договорённости',
    external: false,
  },
];

export default function ContactsPage() {
  return (
    <>
      <PageHero
        eyebrow="Контакты"
        title={
          <>
            Давайте обсудим <span className="gradient-text">ваш проект</span>
          </>
        }
        subtitle="Расскажите о задаче любым удобным способом. Мы изучим вводные, предложим решение и рассчитаем стоимость — бесплатно и без обязательств."
      />

      <section className="pb-24" id="forma">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr]">
            <Reveal>
              <ContactForm />
            </Reveal>

            <Reveal delay={0.12}>
              <div className="flex h-full flex-col gap-5">
                {contacts.map((c) => {
                  const Icon = c.icon;
                  const inner = (
                    <div className="card-hover flex items-start gap-4 p-6">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-accent/25 bg-accent-soft text-accent-light">
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[0.85rem] font-medium uppercase tracking-[0.12em] text-mist-faint">
                          {c.label}
                        </p>
                        <p className="mt-1.5 break-words text-[1.06rem] font-semibold text-mist">{c.value}</p>
                        <p className="mt-1 text-[0.88rem] text-mist-dim">{c.meta}</p>
                      </div>
                    </div>
                  );
                  return c.href ? (
                    <a
                      key={c.label}
                      href={c.href}
                      target={c.external ? '_blank' : undefined}
                      rel={c.external ? 'noopener noreferrer' : undefined}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div key={c.label}>{inner}</div>
                  );
                })}

                <div className="card flex-1 border-accent/25 bg-accent-soft p-6">
                  <div className="flex items-start gap-3">
                    <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent-light" />
                    <div>
                      <p className="font-semibold text-mist">Как проходит первый разговор</p>
                      <p className="mt-2 text-[0.95rem] leading-relaxed text-mist-dim">
                        Вы рассказываете о задаче → мы задаём уточняющие вопросы → предлагаем решение с ориентиром
                        по стоимости и срокам. Без давления и навязывания.
                      </p>
                    </div>
                  </div>
                  <div className="mt-5 border-t border-white/[0.1] pt-5">
                    <p className="text-[0.86rem] leading-relaxed text-mist-faint">
                      Оператор персональных данных: {LEGAL.operatorName}. Обработка данных — в соответствии с{' '}
                      <a href="/privacy" className="text-accent-light underline underline-offset-2">
                        политикой конфиденциальности
                      </a>
                      .
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.06] py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Что дальше"
            title={
              <>
                После заявки — <span className="gradient-text">три простых шага</span>
              </>
            }
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {[
              {
                num: '01',
                title: 'Обсуждение',
                text: 'Созваниваемся или переписываемся, уточняем детали задачи и цели проекта.',
              },
              {
                num: '02',
                title: 'Расчёт',
                text: 'Готовим предложение: решение, стоимость, сроки. Всё прозрачно и фиксировано.',
              },
              {
                num: '03',
                title: 'Старт работ',
                text: 'После согласования условий приступаем к разработке — вы видите прогресс на каждом этапе.',
              },
            ].map((s) => (
              <Reveal key={s.num}>
                <div className="card h-full p-7">
                  <span className="font-display text-[2rem] font-bold leading-none text-accent/35">{s.num}</span>
                  <h3 className="mt-4 text-[1.18rem] font-semibold">{s.title}</h3>
                  <p className="mt-3 text-[0.97rem] leading-relaxed text-mist-dim">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
