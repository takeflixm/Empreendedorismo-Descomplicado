import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface DotMatrixEmblemProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  variant?: 'navy' | 'lime' | 'muted' | 'white';
  className?: string;
}

const SIZE_MAP = {
  xs: 18,
  sm: 22,
  md: 30,
  lg: 42,
} as const;

const DOT_GRID: { cx: number; cy: number; r: number; accent: boolean }[] = [
  { cx: 16, cy: 4, r: 1.5, accent: false },
  { cx: 24, cy: 4, r: 2.0, accent: true },
  { cx: 32, cy: 4, r: 1.5, accent: false },
  { cx: 8, cy: 12, r: 1.5, accent: false },
  { cx: 16, cy: 12, r: 2.0, accent: true },
  { cx: 24, cy: 12, r: 2.2, accent: true },
  { cx: 32, cy: 12, r: 2.0, accent: true },
  { cx: 40, cy: 12, r: 1.5, accent: false },
  { cx: 4, cy: 20, r: 1.4, accent: false },
  { cx: 12, cy: 20, r: 2.0, accent: true },
  { cx: 20, cy: 20, r: 2.3, accent: true },
  { cx: 28, cy: 20, r: 2.3, accent: true },
  { cx: 36, cy: 20, r: 2.0, accent: true },
  { cx: 44, cy: 20, r: 1.4, accent: false },
  { cx: 8, cy: 28, r: 1.5, accent: false },
  { cx: 16, cy: 28, r: 2.0, accent: true },
  { cx: 24, cy: 28, r: 2.2, accent: true },
  { cx: 32, cy: 28, r: 2.0, accent: true },
  { cx: 40, cy: 28, r: 1.5, accent: false },
  { cx: 16, cy: 36, r: 1.5, accent: false },
  { cx: 24, cy: 36, r: 2.0, accent: true },
  { cx: 32, cy: 36, r: 1.5, accent: false },
];

export function DotMatrixEmblem({
  size = 'md',
  variant = 'navy',
  className = '',
}: DotMatrixEmblemProps) {
  const px = SIZE_MAP[size];

  return (
    <svg
      width={px}
      height={Math.round(px * 0.84)}
      viewBox="0 0 48 40"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {DOT_GRID.map((dot, idx) => {
        const fill =
          variant === 'white'
            ? '#FFFFFF'
            : variant === 'lime'
            ? '#C8E01E'
            : variant === 'muted'
            ? '#94A3B8'
            : dot.accent
            ? '#0D2538'
            : '#94A3B8';
        return (
          <circle
            key={idx}
            cx={dot.cx}
            cy={dot.cy}
            r={dot.r}
            fill={fill}
            fillOpacity={dot.accent ? 0.9 : 0.45}
          />
        );
      })}
    </svg>
  );
}

interface DiagonalCtaButtonProps {
  label: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  tone?: 'navy' | 'lime' | 'white' | 'ghost';
  arrow?: 'right' | 'up-right';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function DiagonalCtaButton({
  label,
  onClick,
  type = 'button',
  tone = 'navy',
  arrow = 'up-right',
  size = 'md',
  disabled = false,
  ariaLabel,
  className = '',
}: DiagonalCtaButtonProps) {
  const Icon = arrow === 'right' ? ArrowRight : ArrowUpRight;

  const sizeStyles =
    size === 'sm'
      ? 'text-xs px-3.5 py-2 gap-2'
      : size === 'lg'
      ? 'text-sm sm:text-base px-5 py-3 gap-2.5'
      : 'text-sm px-4 py-2.5 gap-2';

  const toneStyles = disabled
    ? 'bg-[#E2E8F0] text-[#64748B] cursor-not-allowed'
    : tone === 'lime'
    ? 'bg-[#C8E01E] text-[#0F172A] hover:bg-[#BBD217]'
    : tone === 'white'
    ? 'bg-[#FFFFFF] text-[#0F172A] hover:bg-[#F6F7F9] border border-[#E2E8F0]'
    : tone === 'ghost'
    ? 'bg-transparent text-[#0F172A] hover:text-[#0D2538] px-0 py-1 border-b border-[#CBD5E1] hover:border-[#0D2538] rounded-none'
    : 'bg-[#0D2538] text-[#FFFFFF] hover:bg-[#14354F]';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`group inline-flex items-center justify-center font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D2538] ${sizeStyles} ${toneStyles} ${className}`}
    >
      <span>{label}</span>
      <Icon className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 shrink-0" />
    </button>
  );
}
