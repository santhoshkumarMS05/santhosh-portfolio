import { GraduationCap } from 'lucide-react';
import { education } from '../data/portfolio.js';
import { Section } from '../components/Layout.jsx';

export default function Education() {
  return (
    <Section id="education" title="Education">
      <ol className="relative ml-[1.1rem] border-l border-line-strong">
        {education.map((item) => (
          <li key={item.title} className="relative pb-10 pl-8 last:pb-0 sm:pl-10">
            <span
              aria-hidden
              className={`absolute -left-[1.1rem] top-0 grid size-[2.2rem] place-items-center rounded-full border bg-bg ${
                item.current ? 'border-accent text-accent' : 'border-line-strong text-muted'
              }`}
            >
              <GraduationCap className="size-4" aria-hidden />
            </span>
            <div className="glass flex flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="min-w-0">
                <p className="text-sm text-muted">
                  <time>{item.period}</time>
                  {item.current && <span className="ml-2 rounded-full bg-cool/15 px-2 py-0.5 text-xs font-medium text-cool">In progress</span>}
                </p>
                <h3 className="mt-1.5 text-lg font-semibold tracking-tight sm:text-xl">{item.title}</h3>
                <p className="mt-1 text-[0.95rem] text-muted">{item.school}</p>
              </div>
              <p className="shrink-0 self-start rounded-xl border border-line bg-surface-2 px-4 py-2 text-base font-semibold tabular-nums sm:self-center">
                {item.score}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
