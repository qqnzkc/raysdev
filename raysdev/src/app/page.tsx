import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowRight,
  BadgeCheck,
  HeartHandshake,
  Layers,
  MessageCircleMore,
  Rocket,
  Smartphone,
  Wallet,
} from 'lucide-react';
import { HeroVisual } from '@/components/HeroVisual';
import { Reveal, Stagger, StaggerItem } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { ServicesGrid } from '@/components/ServiceCard';
import { FaqAccordion } from '@/components/FaqAccordion';
import { CtaBand } from '@/components/CtaBand';
import { FAQ_ITEMS, PROJECT_CONCEPTS, SITE, WORK_STEPS } from '@/lib/site';

export const metadata: Metadata = {
  title: 'RAYSDEV — создание сайтов под ключ от 5 000 ₽ | Digital-студия',
  description:
    'Создаём сайты под ключ от 5 000 ₽: Landing Page, сайты-визитки, корпоративные сайты, Telegram-боты и Mini Apps. Прозрачная стоимость, адаптивность, поддержка после запуска.',
  alternates: { canonical: '/' },
};

const directions = [
  'Landing Page',
  'Сайты-визитки',
  'Корпоративные сайты',
  'Telegram-боты',
  'Telegram Mini Apps',
  'Автоматизация',
  'CRM-интеграции',
];

const advantages = [
  {
    icon: Wallet,
    title: 'Прозрачная стоимость',
    text: 'Фиксируем цену до начала работ. Вы точно знаете, за что платите — без скрытых доплат и сюрпризов.',
  },
  {
    icon: Layers,
    title: 'Индивидуальная разработка',
    text: 'Каждый проект создаётся под конкретную задачу и аудиторию, а не собирается из типовых шаблонов.',
  },
  {
    icon: Smartphone,
    title: 'Адаптация под смартфоны',
    text: 'Мобильная версия — не дополнение, а обязательная часть проекта. Сайт одинаково удобен на любом экране.',
  },
  {
    icon: MessageCircleMore,
    title: 'Прямое общение с разработчиком',
    text: 'Вы общаетесь напрямую с человеком, который делает продукт. Без менеджеров-посредников и испорченного телефона.',
  },
  {
    icon: HeartHandshake,
    title: 'Поддержка после запуска',
    text: 'Остаёмся на связи после сдачи проекта и помогаем с изменениями в рамках согласованных условий.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: SITE.name,
  url: SITE.url,
  description: SITE.description,
  areaServed: 'RU',
  priceRange: 'от 5 000 ₽',
  serviceType: [
    'Создание сайтов под ключ',
    'Landing Page',
    'Разработка Telegram-ботов',
    'Telegram Mini Apps',
    'Автоматизация бизнеса',
    'CRM-интеграции',
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ПЕРВЫЙ ЭКРАН */}
      <section className="hero-section relative overflow-hidden pb-14 pt-24 sm:pt-28 lg:pb-20 lg:pt-32">
        <div className="grid-glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-56 left-1/4 h-[560px] w-[860px] -translate-x-1/4 rounded-full bg-accent/[0.16] blur-[150px]"
          aria-hidden="true"
        />

        <div className="container-x relative">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
            <div>
              <Reveal>
                <div className="chip">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-pulse-soft rounded-full bg-accent-light" />
                  </span>
                  Digital-студия · Сайты и автоматизация для бизнеса
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <h1 className="mt-6 text-display-1">
                  Создаём сайты, которые <span className="gradient-text">работают на ваш бизнес</span>
                </h1>
              </Reveal>

              <Reveal delay={0.16}>
                <p className="mt-5 max-w-xl text-lead text-mist-dim">
                  Разрабатываем современные сайты, Telegram-решения и инструменты автоматизации.
                  От идеи до готового продукта.
                </p>
              </Reveal>

              <Reveal delay={0.24}>
                <div className="mt-7 inline-flex items-center gap-3 rounded-2xl border border-accent/25 bg-accent-soft px-5 py-3.5">
                  <BadgeCheck className="h-5 w-5 text-accent-light" />
                  <p className="text-[1.05rem] font-semibold text-mist">
                    Создание сайтов <span className="gradient-text">от 5 000 ₽</span>
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.32}>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link href="/kontakty#forma" className="btn-primary btn-lg">
                    Обсудить проект
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                  <Link href="/uslugi" className="btn-secondary btn-lg">
                    Посмотреть услуги
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={0.42}>
                <ul className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-[0.92rem] text-mist-dim">
                  {['Прозрачная стоимость', 'Прямое общение с разработчиком', 'Поддержка после запуска'].map((t) => (
                    <li key={t} className="flex items-center gap-2">
                      <BadgeCheck className="h-4 w-4 text-accent-light" aria-hidden="true" />
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <Reveal delay={0.2} y={34}>
              <HeroVisual />
            </Reveal>
          </div>

          {/* Направления */}
          <Reveal delay={0.1} className="mt-16 lg:mt-20">
            <div className="hairline-top flex flex-wrap items-center justify-center gap-3 pt-10">
              {directions.map((d) => (
                <span key={d} className="chip">
                  {d}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ПРЕИМУЩЕСТВА */}
      <section className="section-pad border-t border-white/[0.06]">
        <div className="container-x">
          <SectionHeading
            eyebrow="Почему RAYSDEV"
            title={
              <>
                Небольшая студия с <span className="gradient-text">большим вниманием</span> к деталям
              </>
            }
            subtitle="Мы не притворяемся корпорацией. Мы делаем качественные продукты для бизнеса — и отвечаем за результат лично."
          />

          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {advantages.map((a) => (
              <StaggerItem key={a.title}>
                <div className="card h-full p-7">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.09] bg-white/[0.04] text-accent-light">
                    <a.icon className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                  <h3 className="mt-5 text-[1.18rem] font-semibold">{a.title}</h3>
                  <p className="mt-3 text-[0.99rem] leading-relaxed text-mist-dim">{a.text}</p>
                </div>
              </StaggerItem>
            ))}
            <StaggerItem>
              <div className="flex h-full flex-col justify-between rounded-card border border-accent/25 bg-accent-soft p-7">
                <div>
                  <Rocket className="h-6 w-6 text-accent-light" strokeWidth={1.8} />
                  <h3 className="mt-5 text-[1.18rem] font-semibold">Готовы начать?</h3>
                  <p className="mt-3 text-[0.99rem] leading-relaxed text-mist-dim">
                    Обсудим задачу и предложим решение под вашу цель и бюджет.
                  </p>
                </div>
                <Link href="/kontakty#forma" className="btn-primary btn-md mt-6 w-full">
                  Оставить заявку
                  <ArrowRight className="h-[18px] w-[18px]" />
                </Link>
              </div>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      {/* УСЛУГИ */}
      <section className="section-pad border-t border-white/[0.06]" id="services">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Услуги"
              title={
                <>
                  Решения, которые <span className="gradient-text">приносят результат</span>
                </>
              }
              subtitle="От быстрого запуска лендинга до комплексной автоматизации — выбирайте направление или расскажите о задаче."
              className="max-w-2xl"
            />
            <Reveal>
              <Link href="/uslugi" className="btn-secondary btn-md">
                Все услуги
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12">
            <ServicesGrid />
          </div>
        </div>
      </section>

      {/* ПОРТФОЛИО */}
      <section className="section-pad border-t border-white/[0.06]">
        <div className="container-x">
          <SectionHeading
            eyebrow="Портфолио"
            title={
              <>
                Концепты, которые показывают <span className="gradient-text">наш подход</span>
              </>
            }
            subtitle="Пока мы собираем портфолио реальных проектов, здесь — демонстрационные концепты, созданные для показа возможностей студии."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {PROJECT_CONCEPTS.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.1}>
                <article className="card-hover group h-full overflow-hidden">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.image}
                      alt={`Концепт: ${p.title} — ${p.category}`}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-ink-950/70 px-3 py-1.5 text-[0.72rem] font-semibold text-mist backdrop-blur-md">
                      Концепт / Демонстрационный проект
                    </span>
                  </div>
                  <div className="p-6">
                    <p className="text-[0.82rem] font-semibold uppercase tracking-[0.14em] text-accent-light">
                      {p.category}
                    </p>
                    <h3 className="mt-2.5 text-[1.32rem] font-semibold">{p.title}</h3>
                    <p className="mt-3 text-[0.97rem] leading-relaxed text-mist-dim">{p.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span key={t} className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-[0.8rem] text-mist-dim">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 text-center">
            <Link href="/portfolio" className="btn-secondary btn-md">
              Подробнее о концептах
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ЭТАПЫ РАБОТЫ */}
      <section className="section-pad border-t border-white/[0.06]" id="process">
        <div className="container-x">
          <SectionHeading
            eyebrow="Как мы работаем"
            title={
              <>
                Понятный процесс <span className="gradient-text">без сюрпризов</span>
              </>
            }
            subtitle="Пять шагов от первого сообщения до готового работающего продукта."
          />

          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {WORK_STEPS.map((step) => (
              <StaggerItem key={step.num}>
                <div className="card relative h-full p-6">
                  <span className="font-display text-[2.1rem] font-bold leading-none text-accent/35">{step.num}</span>
                  <h3 className="mt-4 text-[1.08rem] font-semibold leading-snug">{step.title}</h3>
                  <p className="mt-3 text-[0.93rem] leading-relaxed text-mist-dim">{step.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ЦЕНЫ */}
      <section className="section-pad border-t border-white/[0.06]" id="pricing">
        <div className="container-x">
          <SectionHeading
            eyebrow="Цены"
            title={
              <>
                Прозрачные тарифы <span className="gradient-text">без звёздочек</span>
              </>
            }
            subtitle="Стартовая цена зафиксирована. Для сложных проектов — честный индивидуальный расчёт."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="card relative flex h-full flex-col overflow-hidden border-accent/30 p-8 sm:p-10">
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/20 blur-[80px]"
                  aria-hidden="true"
                />
                <div className="relative">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <h3 className="text-[1.32rem] font-semibold sm:text-[1.5rem]">LANDING START</h3>
                    <span className="chip border-accent/30 bg-accent/10 text-accent-light">Популярный старт</span>
                  </div>
                  <p className="mt-4 text-[1.02rem] leading-relaxed text-mist-dim">
                    Одностраничный сайт для быстрого запуска: продукт, услуга или рекламная кампания.
                  </p>
                  <p className="mt-7">
                    <span className="font-display text-[2.6rem] font-bold leading-none">от 5 000 ₽</span>
                  </p>
                  <ul className="mt-7 space-y-3.5">
                    {[
                      'Одностраничный сайт с индивидуальным дизайном',
                      'Адаптивная вёрстка для смартфонов и десктопа',
                      'Форма заявки с уведомлением в Telegram',
                      'Базовая SEO-разметка: title, description, Open Graph',
                      'Помощь с размещением на хостинге',
                    ].map((f) => (
                      <li key={f} className="flex items-start gap-3 text-[0.98rem] text-mist-dim">
                        <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent-light" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link href="/kontakty#forma" className="btn-primary btn-lg mt-9 w-full">
                    Заказать лендинг
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="card flex h-full flex-col p-8 sm:p-10">
                <h3 className="text-[1.25rem] font-semibold leading-snug sm:text-[1.5rem]">Индивидуальный проект</h3>
                <p className="mt-4 text-[1.02rem] leading-relaxed text-mist-dim">
                  Корпоративные сайты, интернет-магазины, Telegram-боты, Mini Apps, автоматизация и интеграции с CRM.
                </p>
                <p className="mt-7">
                  <span className="font-display text-[2.1rem] font-bold leading-none text-mist-dim">
                    Расчёт по задаче
                  </span>
                </p>
                <ul className="mt-7 space-y-3.5">
                  {[
                    'Бесплатное обсуждение задачи и подбор решения',
                    'Прозрачная смета до начала работ',
                    'Поэтапная разработка с согласованием',
                    'Тестирование, запуск и передача проекта',
                    'Поддержка после запуска по договорённости',
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-3 text-[0.98rem] text-mist-dim">
                      <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-mist-faint" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/kontakty#forma" className="btn-secondary btn-lg mt-9 w-full">
                  Рассчитать стоимость
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad border-t border-white/[0.06]" id="faq">
        <div className="container-x">
          <SectionHeading
            eyebrow="Частые вопросы"
            title={
              <>
                Отвечаем <span className="gradient-text">честно и по делу</span>
              </>
            }
            subtitle="Если не нашли ответ — напишите нам, ответим лично."
          />
          <Reveal className="mt-12">
            <FaqAccordion items={FAQ_ITEMS} />
          </Reveal>
          <Reveal className="mt-8 text-center">
            <Link href="/faq" className="btn-ghost btn-md">
              Все вопросы и ответы
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ФИНАЛЬНЫЙ CTA */}
      <CtaBand />
    </>
  );
}
