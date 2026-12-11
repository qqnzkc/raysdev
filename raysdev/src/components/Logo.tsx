import { cn } from '@/lib/utils';

type Props = { className?: string; withWordmark?: boolean; size?: number };

/**
 * Логотип RAYSDEV: геометрический знак «лучи» + текстовый знак.
 * Знак — три наклонных луча в фирменном градиенте.
 */
export function LogoMark({ className, size = 40 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="raysdev-mark-grad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8F82FF" />
          <stop offset="0.55" stopColor="#6D5DFB" />
          <stop offset="1" stopColor="#5A8BFF" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#raysdev-mark-grad)" />
      <g fill="#fff">
        <rect x="9.6" y="10.5" width="4.6" height="13.2" rx="2.3" transform="rotate(24 11.9 17.1)" opacity="0.75" />
        <rect x="16.6" y="8.2" width="4.6" height="18.6" rx="2.3" transform="rotate(24 18.9 17.5)" />
        <rect x="23.6" y="11.6" width="4.6" height="15.2" rx="2.3" transform="rotate(24 25.9 19.2)" opacity="0.9" />
      </g>
    </svg>
  );
}

export function Logo({ className, withWordmark = true, size = 36 }: Props) {
  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <LogoMark size={size} />
      {withWordmark && (
        <span className="font-display text-[1.12rem] font-bold tracking-[0.015em] text-mist">
          RAYS<span className="gradient-text">DEV</span>
        </span>
      )}
    </span>
  );
}
