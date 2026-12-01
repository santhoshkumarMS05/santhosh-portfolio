import { ArrowUp } from 'lucide-react';
import { profile } from '../data/portfolio.js';
import { Container } from './Layout.jsx';

export default function Footer() {
  return (
    <footer className="border-t border-line py-12">
      <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-accent to-cool font-mono text-xs font-semibold text-white">
            {profile.initials}
          </span>
          <div>
            <p className="font-display font-semibold">{profile.name}</p>
            <p className="font-mono text-xs text-muted">© {new Date().getFullYear()} · All rights reserved</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
          <a href={profile.github} target="_blank" rel="noreferrer" className="transition hover:text-cool">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="transition hover:text-cool">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="transition hover:text-cool">
            Email
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-surface px-3.5 py-1.5 font-mono text-xs font-medium text-ink transition hover:border-cool/50 hover:text-cool"
          >
            <ArrowUp className="size-3.5" aria-hidden />
            Back to top
          </a>
        </div>
      </Container>
    </footer>
  );
}
