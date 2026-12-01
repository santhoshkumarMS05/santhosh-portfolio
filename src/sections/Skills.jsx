import { skills } from '../data/portfolio.js';
import { Section } from '../components/Layout.jsx';
import { pill } from '../lib/ui.js';

const BENTO_SPAN = ['lg:col-span-4', 'lg:col-span-8', 'lg:col-span-4', 'lg:col-span-5', 'lg:col-span-3'];

export default function Skills() {
  return (
    <Section
      id="skills"
      index="02 // Capabilities"
      title="Skills"
      intro="Languages, frameworks and tools I use across machine learning, LLM and full-stack work."
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
        {skills.map(({ title, icon: Icon, items }, i) => (
          <article
            key={title}
            className={`bento-card flex flex-col justify-between rounded-2xl p-6 ${BENTO_SPAN[i] ?? 'lg:col-span-4'}`}
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-cool/25 bg-gradient-to-br from-accent/15 to-cool/15 text-cool">
                    <Icon className="size-[18px]" strokeWidth={1.8} aria-hidden />
                  </span>
                  <h3 className="text-[1rem] font-semibold leading-snug">{title}</h3>
                </div>
                <span className="rounded-full border border-line bg-surface-2 px-2.5 py-0.5 font-mono text-xs text-muted">
                  {String(items.length).padStart(2, '0')}
                </span>
              </div>

              <ul className="mt-5 flex flex-wrap gap-2">
                {items.map((item) => (
                  <li
                    key={item}
                    className={`${pill} hover:border-cool/50 hover:bg-cool/10 hover:text-ink`}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
