import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Info } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { Reveal, Stagger, StaggerItem } from '@/components/Reveal';
import { CtaBand } from '@/components/CtaBand';
import { PROJECT_CONCEPTS } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Портфолио — демонстрационные концепты сайтов',
  description:
    'Демонстрационные концепты RAYSDEV: сайт технологического стартапа, локального бизнеса и премиального бренда. Показываем подход к дизайну и разработке.',
  alternates: { canonical: '/portfolio' },
  openGraph: {
    title: 'Портфолио RAYSDEV — концепты и демонстрационные проекты',
    description: 'Концепты сайтов: стартап, локальный бизнес, премиальный бренд.',
    url: '/portfolio',
  },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Портфолио"
        title={
          <>
            Подход студии <span className="gradient-text">в деталях</span>
          </>
        }
        subtitle="Здесь — демонстрационные концепты, которые показывают, как мы думаем о дизайне, структуре и пользовательском опыте."
      >
        <div className="inline-flex items-start gap-3 rounded-2xl border border-white/[0.1] bg-white/[0.04] px-5 py-4">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-accent-light" />
          <p className="max-w-xl text-[0.95rem] leading-relaxed text-mist-dim">
            Проекты на этой странице — <strong className="font-semibold text-mist">концепты и демонстрационные работы</strong>.
            Мы не выдаём их за реальные заказы. Портфолио реальных проектов будет добавлено по мере их публикации с согласия клиентов.
          </p>
        </div>
      </PageHero>

      <section className="pb-20">
        <div className="container-x">
          <Stagger className="grid gap-8 lg:grid-cols-3">
            {PROJECT_CONCEPTS.map((p) => (
              <StaggerItem key={p.id} className="h-full">
                <article className="card-hover group flex h-full flex-col overflow-hidden">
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
                  <div className="flex flex-1 flex-col p-7">
                    <p className="text-[0.82rem] font-semibold uppercase tracking-[0.14em] text-accent-light">
                      {p.category}
                    </p>
                    <h2 className="mt-2.5 text-[1.42rem] font-semibold">{p.title}</h2>
                    <p className="mt-3.5 flex-1 text-[0.99rem] leading-relaxed text-mist-dim">{p.description}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 text-[0.82rem] text-mist-dim"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-16">
            <div className="card p-8 sm:p-12">
              <div className="grid items-center gap-8 lg:grid-cols-2">
                <div>
                  <h2 className="text-display-3">Хотите такой же — только под свой бизнес?</h2>
                  <p className="mt-4 text-lead text-mist-dim">
                    Каждый проект мы начинаем с задачи, а не с готового шаблона. Расскажите о цели —
                    предложим концепцию именно под ваш продукт и аудиторию.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4 lg:justify-end">
                  <Link href="/kontakty#forma" className="btn-primary btn-lg">
                    Обсудить проект
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                  <Link href="/uslugi" className="btn-secondary btn-lg">
                    Посмотреть услуги
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
