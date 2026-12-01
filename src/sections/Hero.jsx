import { ArrowRight, BadgeCheck, Briefcase, Download, FolderGit2, Mail } from 'lucide-react';
import { profile } from '../data/portfolio.js';
import { btn } from '../lib/ui.js';
import { Container } from '../components/Layout.jsx';
import CopyEmailButton from '../components/CopyEmailButton.jsx';
import SafeImage from '../components/SafeImage.jsx';

// Staggered entrance for the hero only (skipped when reduced motion is on).
const RISE = 'motion-safe:animate-rise';
const delay = (ms) => ({ animationDelay: `${ms}ms` });

export default function Hero() {
  return (
    <section id="top" className="relative overflow-x-clip">
      <Container className="grid grid-cols-1 items-center gap-12 pb-20 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-12 lg:pb-28 lg:pt-16">
        <div className="lg:col-span-7">
          <p
            style={delay(0)}
            className={`${RISE} inline-flex items-center gap-2.5 rounded-full border border-cool/30 bg-surface px-3.5 py-1.5 font-mono text-xs font-medium text-ink/90 backdrop-blur sm:text-[0.8rem]`}
          >
            <span aria-hidden className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cool opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-cool" />
            </span>
            {profile.availability}
          </p>

          <h1
            style={delay(80)}
            className={`${RISE} mt-7 text-[clamp(2.7rem,7.2vw,5.1rem)] font-bold leading-[0.97] tracking-[-0.04em] text-balance`}
          >
            <span className="text-gradient">{profile.name}</span>
          </h1>

          <ul
            style={delay(160)}
            aria-label="Target roles"
            className={`${RISE} mt-6 flex flex-wrap gap-2`}
          >
            {profile.roles.map((role, idx) => (
              <li
                key={role}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[0.9rem] font-medium backdrop-blur sm:text-[0.95rem] ${
                  idx === 0
                    ? 'border-cool/40 bg-cool/10 text-ink'
                    : 'border-line-strong bg-surface text-ink/90'
                }`}
              >
                <span aria-hidden className={`size-1.5 rounded-full ${idx === 0 ? 'bg-cool' : 'bg-accent-text'}`} />
                {role}
              </li>
            ))}
          </ul>

          <p style={delay(240)} className={`${RISE} mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg`}>
            {profile.intro}
          </p>

          <div style={delay(320)} className={`${RISE} mt-8 flex flex-wrap items-center gap-3`}>
            <a href="#projects" className={btn('primary', 'md')}>
              View projects
              <ArrowRight className="size-4" aria-hidden />
            </a>
            <a href={profile.resumeUrl} download="Santhosh_Resume.pdf" className={btn('secondary', 'md')}>
              <Download className="size-4" aria-hidden />
              Download Resume
            </a>
            <CopyEmailButton email={profile.email} buttonStyle="ghost" />
          </div>

          <ul
            style={delay(400)}
            aria-label="Contact links"
            className={`${RISE} mt-9 flex flex-wrap items-center gap-3 text-sm text-muted`}
          >
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 break-all rounded-full border border-line bg-surface px-3.5 py-1.5 transition hover:border-cool/45 hover:text-ink"
              >
                <Mail className="size-4 shrink-0 text-cool" aria-hidden />
                {profile.email}
              </a>
            </li>
            <li>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 transition hover:border-cool/45 hover:text-ink"
              >
                <FolderGit2 className="size-4 text-accent-text" aria-hidden />
                GitHub
              </a>
            </li>
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 transition hover:border-cool/45 hover:text-ink"
              >
                <Briefcase className="size-4 text-accent-text" aria-hidden />
                LinkedIn
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-5">
          <Portrait />
        </div>
      </Container>
    </section>
  );
}

function Portrait() {
  const { heroImage, badge, name } = profile;
  const box = heroImage.subjectBox;

  return (
    <figure style={delay(200)} className={`${RISE} relative mx-auto w-full max-w-[23rem] lg:max-w-[26rem]`}>
      {/* Midnight AI Studio cyan + indigo dual aura */}
      <div aria-hidden className="heat-glow absolute -inset-8 -z-10 rounded-full opacity-55 blur-2xl dark:opacity-85 lg:-inset-14" />

      <div className="bento-card rounded-[1.85rem] p-3">
        <div className="relative">
          <SafeImage
            name={heroImage.name}
            ext={heroImage.ext}
            alt={heroImage.alt}
            label={`Portrait of ${name}`}
            loading="eager"
            className="aspect-[4/5] rounded-[1.35rem] ring-1 ring-line"
          >
            {/* Detection-box overlay, a nod to the computer vision work (only shown once the photo loads) */}
            {box && (
              <div aria-hidden className="pointer-events-none absolute rounded-sm bg-cool/[0.03]" style={box}>
                <span className="absolute left-0 top-0 size-5 rounded-tl-md border-l-2 border-t-2 border-cool" />
                <span className="absolute right-0 top-0 size-5 rounded-tr-md border-r-2 border-t-2 border-cool" />
                <span className="absolute bottom-0 left-0 size-5 rounded-bl-md border-b-2 border-l-2 border-cool" />
                <span className="absolute bottom-0 right-0 size-5 rounded-br-md border-b-2 border-r-2 border-cool" />
                <span className="absolute -top-7 left-0 whitespace-nowrap rounded-md bg-cool px-2 py-0.5 font-mono text-[0.7rem] font-semibold tracking-tight text-cool-ink shadow-md">
                  {heroImage.subjectLabel}
                </span>
              </div>
            )}
          </SafeImage>
        </div>

        <figcaption className="mt-2.5 flex items-center gap-3 rounded-2xl border border-line bg-surface-2 px-3.5 py-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-cool/25 bg-gradient-to-br from-accent/15 to-cool/15 text-cool">
            <BadgeCheck className="size-5" aria-hidden />
          </span>
          <span className="min-w-0">
            <span className="block font-mono text-[0.72rem] font-medium uppercase tracking-wider text-cool">
              {badge.period}
            </span>
            <span className="block text-sm font-semibold leading-snug">{badge.title}</span>
          </span>
        </figcaption>
      </div>
    </figure>
  );
}
