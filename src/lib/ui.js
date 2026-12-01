// Shared class recipes so links and buttons look identical.
const base =
  'items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50';

const variants = {
  primary:
    'bg-gradient-to-r from-accent to-cool text-white shadow-[0_12px_30px_-10px_var(--glow-indigo)] hover:brightness-110 hover:shadow-[0_16px_34px_-10px_var(--glow-cyan)]',
  secondary:
    'border border-line-strong bg-surface text-ink backdrop-blur-xl hover:border-cool/50 hover:bg-surface-elevated',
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
  'inline-flex items-center rounded-md border border-line bg-surface-2 px-2.5 py-1 font-mono text-[0.76rem] font-medium leading-5 text-ink/85 transition-colors';

export const eyebrow =
  'inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-3 py-1 font-mono text-[0.72rem] font-medium uppercase tracking-[0.12em] text-cool';
