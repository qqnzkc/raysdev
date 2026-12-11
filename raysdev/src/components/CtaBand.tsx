import Link from 'next/link';
import { ArrowRight, Send } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SITE } from '@/lib/site';

type Props = {
  title?: string;
  subtitle?: string;
};

/** Финальный CTA-блок «Есть идея?». */
export function CtaBand({
  title = 'Есть идея? Давайте превратим её в работающий продукт',
  subtitle = 'Расскажите о задаче — обсудим детали, предложим решение и рассчитаем стоимость без обязательств.',
}: Props) {
  return (
    <section className="section-pad">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] border border-white/[0.09] bg-ink-850 px-7 py-14 text-center shadow-lift sm:px-14 sm:py-16">
            <div
              className="pointer-events-none absolute -top-24 left-1/2 h-[300px] w-[640px] -translate-x-1/2 rounded-full bg-accent/[0.18] blur-[110px]"
              aria-hidden="true"
            />
            <div className="relative">
              <h2 className="mx-auto max-w-2xl text-display-2">{title}</h2>
              <p className="mx-auto mt-5 max-w-xl text-lead text-mist-dim">{subtitle}</p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <Link href="/kontakty#forma" className="btn-primary btn-lg">
                  Обсудить проект
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <a
                  href={SITE.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary btn-lg"
                  data-metrika="telegram_click"
                >
                  <Send className="h-5 w-5" />
                  Написать в Telegram
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
