import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BadgeCheck, Send } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { ServicesGrid } from '@/components/ServiceCard';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal, Stagger, StaggerItem } from '@/components/Reveal';
import { CtaBand } from '@/components/CtaBand';
import { SERVICES, SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Услуги — создание сайтов, Telegram-боты и автоматизация',
  description:
    'Полный список услуг RAYSDEV: Landing Page от 5 000 ₽, сайты-визитки, корпоративные сайты, Telegram-боты, Mini Apps, автоматизация бизнеса и CRM-интеграции.',
  alternates: { canonical: '/uslugi' },
  openGraph: {
    title: 'Услуги RAYSDEV — сайты и цифровые решения для бизнеса',
    description: 'Landing Page, сайты, Telegram-боты, Mini Apps, автоматизация и CRM-интеграции.',
    url: '/uslugi',
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Услуги"
        title={
          <>
            Цифровые решения <span className="gradient-text">под задачу бизнеса</span>
          </>
        }
        subtitle="Выбирайте направление или опишите задачу — подберём решение и рассчитаем стоимость. Каждый проект разрабатывается индивидуально, без типовых шаблонов."
      >
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/kontakty#forma" className="btn-primary btn-md">
            Рассчитать стоимость
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a href={SITE.telegram} target="_blank" rel="noopener noreferrer" className="btn-secondary btn-md">
            <Send className="h-4 w-4" />
            Задать вопрос
          </a>
        </div>
      </PageHero>

      <section className="pb-20">
        <div className="container-x">
          <ServicesGrid />
        </div>
      </section>

      {/* Подробные блоки по каждой услуге */}
      <section className="border-t border-white/[0.06] py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Подробнее об услугах"
            title={
              <>
                Каждое направление — <span className="gradient-text">детально</span>
              </>
            }
            subtitle="Что входит в работу и каких результатов ожидать."
          />

          <div className="mt-14 space-y-16">
            {SERVICES.map((s) => (
              <Reveal key={s.id}>
                <div id={s.id} className="card scroll-mt-28 overflow-hidden">
                  <div className="grid gap-8 p-8 sm:p-10 lg:grid-cols-[1.1fr_1fr]">
                    <div>
                      <h3 className="text-display-3">{s.title}</h3>
                      <p className="mt-4 text-[1.02rem] leading-relaxed text-mist-dim">{s.description}</p>
                      <div className="mt-6 flex flex-wrap items-center gap-4">
                        <div className="rounded-2xl border border-accent/25 bg-accent-soft px-4 py-2.5 text-[0.95rem] font-semibold text-mist">
                          {s.priceFrom !== null ? s.priceLabel : `Стоимость: ${s.priceLabel.toLowerCase()}`}
                        </div>
                        {s.href && (
                          <Link href={s.href} className="btn-secondary btn-sm">
                            {s.href.startsWith('/uslugi#') ? 'Все детали' : 'Страница услуги'}
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        )}
                      </div>
                    </div>
                    <Stagger className="grid content-start gap-3">
                      {s.bullets.map((b) => (
                        <StaggerItem key={b}>
                          <div className="flex items-start gap-3">
                            <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent-light" aria-hidden="true" />
                            <p className="text-[0.97rem] leading-relaxed text-mist-dim">{b}</p>
                          </div>
                        </StaggerItem>
                      ))}
                    </Stagger>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Не нашли подходящую услугу?"
        subtitle="Опишите задачу своими словами — разберёмся, предложим решение и честно скажем, если сможем помочь."
      />
    </>
  );
}
