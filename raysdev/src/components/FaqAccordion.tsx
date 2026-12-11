'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import type { FaqItem } from '@/lib/site';
import { cn } from '@/lib/utils';

/** Аккордеон FAQ с плавным раскрытием. */
export function FaqAccordion({ items, className }: { items: FaqItem[]; className?: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className={cn('divide-y divide-white/[0.07] rounded-card border border-white/[0.08] bg-ink-850', className)}>
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div key={item.q}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : i)}
              className="flex w-full items-start justify-between gap-6 px-6 py-6 text-left sm:px-8 sm:py-7"
            >
              <span className="font-display text-[1.08rem] font-medium leading-snug text-mist sm:text-[1.18rem]">
                {item.q}
              </span>
              <span
                className={cn(
                  'mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300',
                  isOpen ? 'rotate-45 border-accent/50 bg-accent/15 text-accent-light' : 'border-white/[0.1] text-mist-dim',
                )}
                aria-hidden="true"
              >
                <Plus className="h-[18px] w-[18px]" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-7 text-[1.01rem] leading-relaxed text-mist-dim sm:px-8">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
