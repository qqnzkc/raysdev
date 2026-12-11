import Link from 'next/link';
import { ArrowLeft, Compass, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="relative flex min-h-[78vh] items-center overflow-hidden pt-28">
      <div className="grid-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-1/4 h-[380px] w-[700px] -translate-x-1/2 rounded-full bg-accent/[0.13] blur-[130px]"
        aria-hidden="true"
      />
      <div className="container-x relative py-20 text-center">
        <p className="font-display text-[clamp(5rem,14vw,9rem)] font-bold leading-none text-accent/25">404</p>
        <h1 className="mx-auto mt-2 max-w-xl text-display-2">Страница не найдена</h1>
        <p className="mx-auto mt-5 max-w-md text-lead text-mist-dim">
          Возможно, страница была перемещена или адрес указан с ошибкой. Вернитесь на главную или посмотрите услуги.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-primary btn-lg">
            <Home className="h-5 w-5" />
            На главную
          </Link>
          <Link href="/uslugi" className="btn-secondary btn-lg">
            <Compass className="h-5 w-5" />
            Посмотреть услуги
          </Link>
          <Link href="/kontakty#forma" className="btn-ghost btn-lg">
            <ArrowLeft className="h-5 w-5" />
            Связаться с нами
          </Link>
        </div>
      </div>
    </section>
  );
}
