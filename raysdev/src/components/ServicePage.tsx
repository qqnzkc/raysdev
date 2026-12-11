import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, BadgeCheck, Send } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal, Stagger, StaggerItem } from '@/components/Reveal';
import { CtaBand } from '@/components/CtaBand';
import { SITE } from '@/lib/site';

export type ServiceSection = {
  heading: string;
  lead?: string;
  bullets?: string[];
  text?: string;
};

export type ServicePageProps = {
  eyebrow: string;
  title: ReactNode;
  subtitle: string;
  priceLabel: string;
  priceNote?: string;
  sections: ServiceSection[];
  finalNote?: string;
};

/** Универсальный макет страницы услуги. */
export function ServicePage({ eyebrow, title, subtitle, priceLabel, priceNote, sections, finalNote }: ServicePageProps) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} subtitle={subtitle}>
        <div className="flex flex-wrap items-center gap-4">
          <div className="inline-flex items-center gap-3 rounded-2xl border border-accent/25 bg-accent-soft px-5 py-3">
            <BadgeCheck className="h-5 w-5 text-accent-light" />
            <p className="font-semibold text-mist">{priceLabel}</p>
          </div>
          <Link href="/kontakty#forma" className="btn-primary btn-md">
            Обсудить проект
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a href={SITE.telegram} target="_blank" rel="noopener noreferrer" className="btn-secondary btn-md">
            <Send className="h-4 w-4" />
            Telegram
          </a>
        </div>
        {priceNote && <p className="mt-4 text-[0.92rem] text-mist-faint">{priceNote}</p>}
      </PageHero>

      {sections.map((section, i) => (
        <section key={section.heading} className={i === 0 ? 'pb-4' : 'section-pad'}>
          <div className="container-x">
            {i > 0 && <div className="mb-14 h-px w-full bg-white/[0.07]" aria-hidden="true" />}
            <div className={i % 2 === 1 ? 'xl:flex xl:flex-row-reverse xl:items-start xl:gap-12' : ''}>
              <div className={i % 2 === 1 ? 'xl:w-[42%] xl:shrink-0' : ''}>
                <SectionHeading title={section.heading} subtitle={section.lead} />
                {section.text && (
                  <Reveal delay={0.1}>
                    <p className="mt-6 max-w-2xl text-[1.03rem] leading-relaxed text-mist-dim">{section.text}</p>
                  </Reveal>
                )}
              </div>

              {section.bullets && (
                <Stagger className={i % 2 === 1 ? 'mt-10 grid gap-4 xl:mt-0 xl:min-w-0 xl:flex-1' : 'mt-10 grid gap-4 sm:grid-cols-2'}>
                  {section.bullets.map((b) => (
                    <StaggerItem key={b}>
                      <div className="card flex items-start gap-4 p-6">
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent-light">
                          <BadgeCheck className="h-4 w-4" />
                        </span>
                        <p className="text-[0.99rem] leading-relaxed text-mist-dim">{b}</p>
                      </div>
                    </StaggerItem>
                  ))}
                </Stagger>
              )}
            </div>
          </div>
        </section>
      ))}

      {finalNote && (
        <section className="pb-4">
          <div className="container-x">
            <Reveal>
              <div className="card border-accent/25 bg-accent-soft p-8 sm:p-10">
                <p className="text-lead text-mist">{finalNote}</p>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
