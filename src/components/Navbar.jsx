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
    <header className="sticky top-0 z-50 border-b border-line bg-bg/70 backdrop-blur-xl backdrop-saturate-150">
      <nav aria-label="Primary" className="mx-auto flex h-16 w-full max-w-6xl items-center gap-3 px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5 rounded-lg font-semibold tracking-tight" onClick={() => setOpen(false)}>
          <span className="grid size-9 place-items-center rounded-[10px] bg-ink text-[0.8rem] font-bold text-bg">
            {profile.initials}
          </span>
          <span className="hidden text-[0.95rem] sm:inline">{profile.name}</span>
        </a>

        <ul className="ml-auto hidden items-center gap-0.5 lg:flex">
          {navLinks.map((link) => {
            const isActive = active === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative rounded-full px-3 py-2 text-sm transition-colors ${
                    isActive ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden
                    className={`absolute inset-x-3 -bottom-px h-px origin-center bg-accent transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="ml-auto flex items-center gap-2 lg:ml-3">
          <ThemeToggle />
          <a href={profile.resumeUrl} download="Santhosh_Resume.pdf" className={btn('primary', 'sm', 'hidden sm:inline-flex')}>
            <Download className="size-4" aria-hidden />
            Download Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid size-10 place-items-center rounded-full border border-line bg-surface text-ink backdrop-blur transition hover:border-line-strong lg:hidden"
          >
            {open ? <X className="size-[18px]" aria-hidden /> : <Menu className="size-[18px]" aria-hidden />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line lg:hidden">
          <ul className="mx-auto grid max-w-6xl gap-1 px-5 py-4 sm:px-8">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-3 py-3 text-base transition ${
                    active === link.id ? 'bg-surface-2 text-ink' : 'text-muted hover:bg-surface-2 hover:text-ink'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2 sm:hidden">
              <a href={profile.resumeUrl} download="Santhosh_Resume.pdf" className={btn('primary', 'md', 'w-full')}>
                <Download className="size-4" aria-hidden />
                Download Resume
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
