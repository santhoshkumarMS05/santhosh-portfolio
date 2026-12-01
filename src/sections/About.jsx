import { focusAreas, profile, projects, quickFacts } from '../data/portfolio.js';
import { Section } from '../components/Layout.jsx';

const projectName = Object.fromEntries(projects.map((p) => [p.id, p.name]));

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <p className="text-lg leading-[1.7] text-ink/85 sm:text-xl sm:leading-[1.65] lg:col-span-7">{profile.bio}</p>

        <dl className="glass self-start rounded-2xl lg:col-span-5">
          {quickFacts.map((fact, i) => (
            <div key={fact.label} className={`grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-[7.5rem_1fr] sm:gap-4 ${i > 0 ? 'border-t border-line' : ''}`}>
              <dt className="text-sm text-muted">{fact.label}</dt>
              <dd className="text-[0.95rem] font-medium">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-14 grid grid-cols-1 border-t border-line md:grid-cols-3">
        {focusAreas.map(({ icon: Icon, title, text, projects: used }, i) => (
          <div
            key={title}
            className={`py-8 md:px-8 ${i === 0 ? 'md:pl-0' : 'border-t border-line md:border-l md:border-t-0'} ${i === focusAreas.length - 1 ? 'md:pr-0' : ''}`}
          >
            <Icon className="size-6 text-accent" strokeWidth={1.75} aria-hidden />
            <h3 className="mt-4 text-lg font-semibold tracking-tight">{title}</h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{text}</p>
            <p className="mt-4 text-sm">
              <span className="text-muted">Used in </span>
              {used.map((id, j) => (
                <span key={id}>
                  {j > 0 && <span className="text-muted">, </span>}
                  <a href={`#project-${id}`} className="font-medium underline decoration-line-strong underline-offset-4 transition hover:decoration-accent">
                    {projectName[id]}
                  </a>
                </span>
              ))}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
