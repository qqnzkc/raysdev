'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Check, LayoutTemplate, Bot, Workflow, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * Авторская 3D-композиция первого экрана:
 * мокап интерфейса сайта в «браузерном окне» + плавающие карточки.
 * Изображение hero-bg.jpg используется как атмосферный фон.
 */
export function HeroVisual() {
  const reduce = useReducedMotion();
  const float = (delay: number, y = -10) =>
    reduce
      ? {}
      : {
          animate: { y: [0, y, 0] },
          transition: { duration: 7, repeat: Infinity, ease: 'easeInOut' as const, delay },
        };

  return (
    <div className="relative mx-auto w-full max-w-[620px] lg:max-w-none">
      {/* Атмосферный фон */}
      <div className="pointer-events-none absolute -inset-10 overflow-hidden rounded-[40px]" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero-bg.jpg"
          alt=""
          className="h-full w-full object-cover opacity-45"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-ink-950 via-ink-950/40 to-transparent" />
      </div>

      <div
        className="pointer-events-none absolute -right-8 top-6 h-56 w-56 rounded-full bg-accent/25 blur-[90px]"
        aria-hidden="true"
      />

      {/* Окно браузера с мокапом */}
      <motion.div
        initial={reduce ? { opacity: 1 } : { opacity: 0, y: 28, rotateX: 6 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        className="relative rounded-[20px] border border-white/[0.12] bg-ink-850/95 shadow-lift backdrop-blur-sm"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Тайтлбар */}
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-5 py-3.5">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
          <div className="flex h-6 flex-1 items-center rounded-full bg-white/[0.05] px-3.5">
            <span className="text-[0.62rem] font-medium tracking-wide text-mist-faint">raysvpn.cfd</span>
          </div>
          <Sparkles className="h-3.5 w-3.5 text-accent-light/70" aria-hidden="true" />
        </div>

        {/* Контент мокапа */}
        <div className="space-y-5 px-6 py-6">
          {/* Мини-хиро */}
          <div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-light" aria-hidden="true" />
              <span className="text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-accent-light">
                Digital Studio
              </span>
            </div>
            <div className="mt-3 space-y-2" aria-hidden="true">
              <div className="h-3.5 w-[82%] rounded-full bg-gradient-to-r from-white/85 to-white/45" />
              <div className="h-3.5 w-[58%] rounded-full bg-gradient-to-r from-accent-light to-accent/40" />
            </div>
            <div className="mt-3.5 space-y-1.5" aria-hidden="true">
              <div className="h-1.5 w-[72%] rounded-full bg-white/[0.14]" />
              <div className="h-1.5 w-[60%] rounded-full bg-white/[0.14]" />
            </div>
            <div className="mt-4 flex gap-2" aria-hidden="true">
              <div className="h-7 w-24 rounded-full bg-accent-gradient" />
              <div className="h-7 w-20 rounded-full border border-white/[0.14]" />
            </div>
          </div>

          {/* Сетка карточек */}
          <div className="grid grid-cols-3 gap-2.5" aria-hidden="true">
            {[LayoutTemplate, Bot, Workflow].map((Icon, i) => (
              <div
                key={i}
                className={cn(
                  'rounded-xl border border-white/[0.09] bg-white/[0.035] p-3',
                  i === 1 && 'border-accent/25 bg-accent/[0.08]',
                )}
              >
                <Icon className="h-4 w-4 text-accent-light/90" strokeWidth={1.8} />
                <div className="mt-2.5 h-1.5 w-[80%] rounded-full bg-white/[0.14]" />
                <div className="mt-1.5 h-1.5 w-[55%] rounded-full bg-white/[0.09]" />
              </div>
            ))}
          </div>

          {/* Мини-график */}
          <div className="flex items-end gap-2 rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 pb-3.5 pt-4" aria-hidden="true">
            {[38, 55, 42, 68, 52, 78, 64, 88, 72, 95].map((h, i) => (
              <div
                key={i}
                className={cn('flex-1 rounded-t-md', i > 6 ? 'bg-accent-gradient' : 'bg-white/[0.12]')}
                style={{ height: `${h * 0.62}px` }}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Плавающие карточки */}
      <motion.div
        {...float(0.4, -12)}
        initial={reduce ? { opacity: 1 } : { opacity: 0, x: -20 }}
        animate={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -left-2 top-[18%] rounded-2xl border border-white/[0.12] bg-ink-800/95 px-4 py-3 shadow-lift backdrop-blur-md sm:-left-8"
      >
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/20 text-accent-light">
            <Check className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="text-[0.72rem] font-semibold text-mist">Landing Page</p>
            <p className="text-[0.62rem] text-mist-faint">от 5 000 ₽</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        {...float(1.1, -9)}
        initial={reduce ? { opacity: 1 } : { opacity: 0, x: 20 }}
        animate={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -right-2 bottom-[14%] rounded-2xl border border-white/[0.12] bg-ink-800/95 px-4 py-3 shadow-lift backdrop-blur-md sm:-right-6"
      >
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/20 text-accent-light">
            <Check className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="text-[0.72rem] font-semibold text-mist">Telegram-бот</p>
            <p className="text-[0.62rem] text-mist-faint">под задачу бизнеса</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
