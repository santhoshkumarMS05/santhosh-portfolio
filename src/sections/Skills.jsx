import { skills } from '../data/portfolio.js';
import { Section } from '../components/Layout.jsx';
import { pill } from '../lib/ui.js';

export default function Skills() {
  return (
    <Section id="skills" title="Skills" intro="Languages, frameworks and tools I use across machine learning, LLM and full-stack work.">
      <div className="glass overflow-hidden rounded-2xl">
        {skills.map(({ title, icon: Icon, items }, i) => (
          <div
            key={title}
            className={`grid grid-cols-1 gap-4 px-5 py-6 sm:px-7 md:grid-cols-[17rem_1fr] md:items-start md:gap-8 ${i > 0 ? 'border-t border-line' : ''}`}
          >
            <h3 className="flex items-center gap-3 text-[0.95rem] font-semibold">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-surface-2 text-accent">
                <Icon className="size-[18px]" strokeWidth={1.75} aria-hidden />
              </span>
              {title}
            </h3>
            <ul className="flex flex-wrap gap-2 md:pt-1">
              {items.map((item) => (
                <li key={item} className={`${pill} transition hover:border-accent/50 hover:text-ink`}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
