'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X, Send } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { NAV_LINKS, SITE } from '@/lib/site';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled ? 'border-b border-white/[0.06] bg-ink-950/85 backdrop-blur-xl' : 'bg-transparent',
      )}
    >
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <Link href="/" aria-label="RAYSDEV — на главную" className="shrink-0">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Основная навигация">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-[0.95rem] font-medium text-mist-dim transition-colors duration-200 hover:bg-white/[0.05] hover:text-mist"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/kontakty#forma"
            className="btn-primary btn-sm hidden sm:inline-flex"
            onClick={() => trackEvent('order_click', { place: 'header' })}
          >
            Обсудить проект
            <ArrowRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.04] text-mist lg:hidden"
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[72px] bottom-0 z-40 overflow-y-auto border-t border-white/[0.06] bg-ink-950/97 backdrop-blur-2xl lg:hidden"
          >
            <nav className="container-x flex flex-col gap-1 py-8" aria-label="Мобильная навигация">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 + i * 0.055, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-white/[0.06] py-4 font-display text-[1.35rem] font-medium text-mist"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.38, duration: 0.45 }}
                className="mt-8 flex flex-col gap-3"
              >
                <Link
                  href="/kontakty#forma"
                  onClick={() => {
                    setOpen(false);
                    trackEvent('order_click', { place: 'mobile_menu' });
                  }}
                  className="btn-primary btn-lg w-full"
                >
                  Обсудить проект
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <a
                  href={SITE.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('telegram_click', { place: 'mobile_menu' })}
                  className="btn-secondary btn-lg w-full"
                >
                  <Send className="h-5 w-5" />
                  Написать в Telegram
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
