'use client';

import Link from 'next/link';
import {
  ArrowUpRight,
  Building2,
  LayoutTemplate,
  Monitor,
  Plug,
  Smartphone,
  Bot,
  Workflow,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Stagger, StaggerItem } from '@/components/Reveal';
import type { ServiceItem } from '@/lib/site';
import { SERVICES } from '@/lib/site';
import { trackEvent } from '@/lib/analytics';

const ICONS: Record<ServiceItem['icon'], LucideIcon> = {
  layout: LayoutTemplate,
  monitor: Monitor,
  building: Building2,
  bot: Bot,
  smartphone: Smartphone,
  workflow: Workflow,
  plug: Plug,
};

export function ServiceCard({ service }: { service: ServiceItem }) {
  const Icon = ICONS[service.icon];

  return (
    <article className="card-hover group flex h-full flex-col p-7">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/25 bg-accent-soft text-accent-light transition-colors duration-300 group-hover:border-accent/45 group-hover:bg-accent/20">
        <Icon className="h-[22px] w-[22px]" strokeWidth={1.8} />
      </div>

      <h3 className="mt-6 text-[1.28rem] font-semibold leading-snug">{service.title}</h3>
      <p className="mt-3 flex-1 text-[0.99rem] leading-relaxed text-mist-dim">{service.short}</p>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-5">
        <div className="min-h-[42px]">
          {service.priceFrom !== null ? (
            <>
              <p className="text-[0.78rem] font-medium uppercase tracking-[0.12em] text-mist-faint">Стоимость</p>
              <p className="mt-1 font-display text-[1.12rem] font-semibold text-mist">{service.priceLabel}</p>
            </>
          ) : (
            <>
              <p className="text-[0.78rem] font-medium uppercase tracking-[0.12em] text-mist-faint">Стоимость</p>
              <p className="mt-1 text-[0.95rem] font-semibold text-mist-dim">{service.priceLabel}</p>
            </>
          )}
        </div>
        <Link
          href={service.href ?? '/kontakty#forma'}
          onClick={() => trackEvent('order_click', { place: 'service_card', service: service.id })}
          className="btn-secondary btn-sm shrink-0"
        >
          {service.priceFrom !== null ? 'Подробнее' : 'Рассчитать'}
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

export function ServicesGrid() {
  return (
    <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {SERVICES.map((s) => (
        <StaggerItem key={s.id} className="h-full">
          <ServiceCard service={s} />
        </StaggerItem>
      ))}
    </Stagger>
  );
}
