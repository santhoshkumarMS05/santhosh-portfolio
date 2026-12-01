import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { navLinks, profile } from '../data/portfolio.js';
import { useActiveSection } from '../hooks/useActiveSection.js';
import { btn } from '../lib/ui.js';
import ThemeToggle from './ThemeToggle.jsx';

const SECTION_IDS = navLinks.map((l) => l.id);

export default function Navbar() {
  const active = useActiveSection(SECTION_IDS);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="glass mx-auto max-w-6xl rounded-2xl lg:rounded-full">
        <nav aria-label="Primary" className="flex h-14 items-center gap-3 px-3 sm:h-16 sm:px-4">
          <a
            href="#top"
            className="flex items-center gap-2.5 rounded-full pr-2 font-display font-semibold tracking-tight"
            onClick={() => setOpen(false)}
          >
            <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-accent to-cool font-mono text-[0.78rem] font-semibold text-white shadow-[0_6px_18px_-6px_var(--glow-indigo)]">
              {profile.initials}
            </span>
            <span className="hidden text-[0.95rem] sm:inline">{profile.name}</span>
          </a>

          <ul className="ml-auto hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-surface-2 text-ink ring-1 ring-line-strong'
                        : 'text-muted hover:bg-surface-2/60 hover:text-ink'
                    }`}
                  >
                    {isActive && <span aria-hidden className="size-1.5 rounded-full bg-cool" />}
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="ml-auto flex items-center gap-2 lg:ml-3">
            <ThemeToggle />
            <a href={profile.resumeUrl} download="Santhosh_Resume.pdf" className={btn('primary', 'sm', 'hidden sm:inline-flex')}>
              <Download className="size-4" aria-hidden />
              Resume
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid size-10 place-items-center rounded-full border border-line bg-surface-2 text-ink transition hover:border-cool/50 lg:hidden"
            >
              {open ? <X className="size-[18px]" aria-hidden /> : <Menu className="size-[18px]" aria-hidden />}
            </button>
          </div>
        </nav>

        {open && (
          <div id="mobile-menu" className="border-t border-line lg:hidden">
            <ul className="grid gap-1 px-3 py-3 sm:px-4">
              {navLinks.map((link) => {
                const isActive = active === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-3 text-base font-medium transition ${
                        isActive ? 'bg-surface-2 text-ink ring-1 ring-line' : 'text-muted hover:bg-surface-2 hover:text-ink'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && <span aria-hidden className="size-1.5 rounded-full bg-cool" />}
                    </a>
                  </li>
                );
              })}
              <li className="pt-2 sm:hidden">
                <a href={profile.resumeUrl} download="Santhosh_Resume.pdf" className={btn('primary', 'md', 'w-full')}>
                  <Download className="size-4" aria-hidden />
                  Download Resume
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
