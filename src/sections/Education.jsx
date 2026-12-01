import { GraduationCap } from 'lucide-react';
import { education } from '../data/portfolio.js';
import { Section } from '../components/Layout.jsx';

export default function Education() {
  return (
    <Section id="education" index="05 // Background" title="Education">
      <ol className="relative ml-[1.1rem] border-l border-line-strong">
        {education.map((item) => (
          <li key={item.title} className="relative pb-8 pl-8 last:pb-0 sm:pl-10">
            <span
              aria-hidden
              className={`absolute -left-[1.1rem] top-0 grid size-[2.2rem] place-items-center rounded-full border ${
                item.current
                  ? 'border-cool bg-bg text-cool shadow-[0_0_20px_-4px_var(--glow-cyan)]'
                  : 'border-line-strong bg-bg text-muted'
              }`}
            >
              <GraduationCap className="size-4" aria-hidden />
            </span>
            <div className="bento-card flex flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
                  <time>{item.period}</time>
                  {item.current && (
                    <span className="rounded-full border border-cool/30 bg-cool/12 px-2.5 py-0.5 text-[0.72rem] font-semibold text-cool">
                      In progress
                    </span>
                  )}
                </p>
                <h3 className="mt-2 text-lg font-semibold tracking-tight sm:text-xl">{item.title}</h3>
                <p className="mt-1 text-[0.95rem] text-muted">{item.school}</p>
              </div>
              <p className="shrink-0 self-start rounded-xl border border-line-strong bg-surface-2 px-4 py-2 font-mono text-sm font-semibold tabular-nums text-ink sm:self-center">
                {item.score}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
