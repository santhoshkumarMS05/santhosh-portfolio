import { ArrowUp } from 'lucide-react';
import { profile } from '../data/portfolio.js';
import { Container } from './Layout.jsx';

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-semibold">{profile.name}</p>
          <p className="mt-1 text-sm text-muted">© {new Date().getFullYear()}. All rights reserved.</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
          <a href={profile.github} target="_blank" rel="noreferrer" className="transition hover:text-ink">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="transition hover:text-ink">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="transition hover:text-ink">
            Email
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-ink transition hover:border-line-strong"
          >
            <ArrowUp className="size-3.5" aria-hidden />
            Back to top
          </a>
        </div>
      </Container>
    </footer>
  );
}
