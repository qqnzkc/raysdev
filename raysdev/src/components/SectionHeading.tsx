import type { ReactNode } from 'react';
import { Reveal } from '@/components/Reveal';
import { cn } from '@/lib/utils';

type Props = {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
  titleClassName?: string;
};

export function SectionHeading({ eyebrow, title, subtitle, align = 'left', className, titleClassName }: Props) {
  return (
    <Reveal className={cn(align === 'center' && 'mx-auto max-w-2xl text-center', className)}>
      {eyebrow && (
        <p className="eyebrow">
          <span className="inline-block h-px w-7 bg-accent-light" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2 className={cn('mt-4 text-display-2', titleClassName)}>{title}</h2>
      {subtitle && (
        <p className={cn('mt-5 text-lead text-mist-dim', align === 'center' && 'mx-auto max-w-xl')}>{subtitle}</p>
      )}
    </Reveal>
  );
}
