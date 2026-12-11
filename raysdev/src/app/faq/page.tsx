import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Send } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { FaqAccordion } from '@/components/FaqAccordion';
import { Reveal } from '@/components/Reveal';
import { FAQ_ITEMS, SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'FAQ — частые вопросы о создании сайтов и разработке',
  description:
    'Ответы на частые вопросы: сколько стоит сайт, сколько длится разработка, адаптация под телефон, условия оплаты, изменения после сдачи и как начать сотрудничество.',
  alternates: { canonical: '/faq' },
  openGraph: {
    title: 'FAQ RAYSDEV — частые вопросы',
    description: 'Стоимость, сроки, оплата, поддержка — отвечаем честно и по делу.',
    url: '/faq',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
};

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        eyebrow="Частые вопросы"
        title={
          <>
            Отвечаем <span className="gradient-text">честно и по делу</span>
          </>
        }
        subtitle="Собрали вопросы, которые чаще всего задают перед началом работы. Если вашего вопроса нет — напишите нам."
      />

      <section className="pb-24">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <FaqAccordion items={FAQ_ITEMS} />
            </Reveal>

            <Reveal className="mt-12">
              <div className="card p-8 text-center sm:p-10">
                <h2 className="text-display-3">Остался вопрос?</h2>
                <p className="mx-auto mt-4 max-w-md text-lead text-mist-dim">
                  Напишите нам — ответим лично, без ботов и шаблонных фраз.
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-4">
                  <Link href="/kontakty#forma" className="btn-primary btn-lg">
                    Задать вопрос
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
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
