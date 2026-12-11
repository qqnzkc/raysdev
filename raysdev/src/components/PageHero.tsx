import type { ReactNode } from 'react';
import { Reveal } from '@/components/Reveal';
import { cn } from '@/lib/utils';

type Props = {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
  className?: string;
};

/** Общий герой внутренних страниц. */
export function PageHero({ eyebrow, title, subtitle, children, className }: Props) {
  return (
    <section className={cn('relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20', className)}>
      <div className="grid-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-accent/[0.13] blur-[130px]"
        aria-hidden="true"
      />
      <div className="container-x relative">
        <Reveal>
          {eyebrow && (
            <p className="eyebrow">
              <span className="inline-block h-px w-7 bg-accent-light" aria-hidden="true" />
              {eyebrow}
            </p>
          )}
          <h1 className="mt-4 max-w-3xl text-display-1">{title}</h1>
          {subtitle && <p className="mt-6 max-w-2xl text-lead text-mist-dim">{subtitle}</p>}
          {children && <div className="mt-8">{children}</div>}
        </Reveal>
      </div>
    </section>
  );
}
