// Shared class recipes so links and buttons look identical.
const base =
  'items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50';

const variants = {
  primary:
    'bg-accent text-accent-ink shadow-[0_10px_30px_-12px_var(--accent)] hover:brightness-110',
  secondary:
    'border border-line-strong bg-surface text-ink backdrop-blur-xl hover:border-ink/40 hover:bg-surface-2',
  ghost: 'text-muted hover:bg-surface-2 hover:text-ink',
};

const sizes = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-[0.95rem]',
  icon: 'size-10',
};

export const btn = (variant = 'primary', size = 'md', extra = '') =>
  [/\bhidden\b/.test(extra) ? '' : 'inline-flex', base, variants[variant], sizes[size], extra]
    .filter(Boolean)
    .join(' ');

export const pill =
  'inline-flex items-center rounded-md border border-line bg-surface-2 px-2.5 py-1 text-[0.8125rem] font-medium leading-5 text-ink/85';
