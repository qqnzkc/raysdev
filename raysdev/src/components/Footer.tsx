import Link from 'next/link';
import { Send, Mail, ArrowUpRight } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { NAV_LINKS, SERVICES, SITE, LEGAL } from '@/lib/site';

const companyLinks = [
  { label: 'Портфолио', href: '/portfolio' },
  { label: 'Этапы работы', href: '/#process' },
  { label: 'Цены', href: '/#pricing' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Контакты', href: '/kontakty' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.07] bg-ink-900">
      <div className="container-x py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div className="max-w-sm">
            <Link href="/" aria-label="RAYSDEV — на главную">
              <Logo />
            </Link>
            <p className="mt-5 text-[0.98rem] leading-relaxed text-mist-dim">
              Digital-студия: создаём сайты, Telegram-решения и инструменты автоматизации,
              которые помогают бизнесу выглядеть профессионально и получать клиентов.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={SITE.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary btn-sm"
                data-metrika="telegram_click"
              >
                <Send className="h-4 w-4" />
                Telegram
              </a>
              <a href={`mailto:${SITE.email}`} className="btn-secondary btn-sm">
                <Mail className="h-4 w-4" />
                {SITE.email}
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-[0.85rem] font-semibold uppercase tracking-[0.16em] text-mist-faint">Услуги</h3>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link
                    href={s.href ?? '/uslugi'}
                    className="text-[0.96rem] text-mist-dim transition-colors hover:text-mist"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[0.85rem] font-semibold uppercase tracking-[0.16em] text-mist-faint">Компания</h3>
            <ul className="mt-5 space-y-3">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[0.96rem] text-mist-dim transition-colors hover:text-mist">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[0.85rem] font-semibold uppercase tracking-[0.16em] text-mist-faint">Начать проект</h3>
            <p className="mt-5 text-[0.96rem] leading-relaxed text-mist-dim">
              Расскажите о задаче — предложим решение и рассчитаем стоимость.
            </p>
            <Link href="/kontakty#forma" className="btn-primary btn-md mt-5">
              Обсудить проект
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <p className="mt-5 text-[0.85rem] leading-relaxed text-mist-faint">
              {LEGAL.operatorName}
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/[0.07] pt-8 text-[0.86rem] text-mist-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {SITE.name}. Все права защищены.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacy" className="transition-colors hover:text-mist-dim">
              Политика конфиденциальности
            </Link>
            <Link href="/privacy#consent" className="transition-colors hover:text-mist-dim">
              Согласие на обработку ПД
            </Link>
            <span>
              Сайт: <a href={SITE.url.replace(/\/$/, '')} className="transition-colors hover:text-mist-dim">raysvpn.cfd</a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
