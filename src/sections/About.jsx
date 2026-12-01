import { focusAreas, profile, projects, quickFacts } from '../data/portfolio.js';
import { Section } from '../components/Layout.jsx';

const projectName = Object.fromEntries(projects.map((p) => [p.id, p.name]));

export default function About() {
  return (
    <Section id="about" index="01 // About" title="About">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="bento-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-7">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-cool">Profile Summary</p>
            <p className="mt-4 text-lg leading-[1.7] text-ink/90 sm:text-[1.18rem] sm:leading-[1.7]">{profile.bio}</p>
          </div>
          <div className="mt-6 h-px w-full bg-gradient-to-r from-accent/40 via-cool/40 to-transparent" aria-hidden />
        </div>

        <dl className="bento-card flex flex-col justify-between rounded-2xl lg:col-span-5">
          {quickFacts.map((fact, i) => (
            <div
              key={fact.label}
              className={`grid grid-cols-1 gap-1.5 px-6 py-5 sm:grid-cols-[7.5rem_1fr] sm:items-baseline sm:gap-4 ${
                i > 0 ? 'border-t border-line' : ''
              }`}
            >
              <dt className="font-mono text-xs font-medium uppercase tracking-wider text-cool">{fact.label}</dt>
              <dd className="text-[0.96rem] font-medium text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        {focusAreas.map(({ icon: Icon, title, text, projects: used }) => (
          <article key={title} className="bento-card flex flex-col rounded-2xl p-6 sm:p-7">
            <span className="grid size-11 place-items-center rounded-xl border border-cool/25 bg-gradient-to-br from-accent/15 to-cool/15 text-cool">
              <Icon className="size-5" strokeWidth={1.8} aria-hidden />
            </span>
            <h3 className="mt-5 text-lg font-semibold tracking-tight">{title}</h3>
            <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted">{text}</p>
            <div className="mt-auto pt-5">
              <p className="mb-2 font-mono text-[0.7rem] uppercase tracking-wider text-muted">Applied in</p>
              <div className="flex flex-wrap gap-1.5">
                {used.map((id) => (
                  <a
                    key={id}
                    href={`#project-${id}`}
                    className="rounded-md border border-line bg-surface-2 px-2.5 py-1 font-mono text-xs font-medium text-ink/85 transition hover:border-cool/50 hover:bg-cool/10 hover:text-cool"
                  >
                    {projectName[id]}
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
