import { BadgeCheck, Briefcase, Download, FolderGit2, Mail } from 'lucide-react';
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
      <Container className="grid grid-cols-1 items-center gap-14 pb-20 pt-12 sm:pt-16 lg:grid-cols-12 lg:gap-12 lg:pb-28 lg:pt-20">
        <div className="lg:col-span-7">
          <p
            style={delay(0)}
            className={`${RISE} inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm text-ink/80 backdrop-blur`}
          >
            <span aria-hidden className="size-2 rounded-full bg-cool shadow-[0_0_0_3px_color-mix(in_oklab,var(--cool)_25%,transparent)]" />
            {profile.availability}
          </p>

          <h1
            style={delay(80)}
            className={`${RISE} mt-7 text-[clamp(2.75rem,7.4vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-balance`}
          >
            {profile.name}
          </h1>

          <ul
            style={delay(160)}
            aria-label="Target roles"
            className={`${RISE} mt-6 flex flex-wrap gap-2`}
          >
            {profile.roles.map((role) => (
              <li
                key={role}
                className="rounded-full border border-line-strong bg-surface px-3.5 py-1.5 text-[0.95rem] font-medium text-ink/90 backdrop-blur sm:text-base"
              >
                {role}
              </li>
            ))}
          </ul>

          <p style={delay(240)} className={`${RISE} mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg`}>
            {profile.intro}
          </p>

          <div style={delay(320)} className={`${RISE} mt-9 flex flex-wrap items-center gap-3`}>
            <a href="#projects" className={btn('primary', 'md')}>
              View projects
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
            className={`${RISE} mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted`}
          >
            <li>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 break-all transition hover:text-ink">
                <Mail className="size-4 shrink-0" aria-hidden />
                {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-ink">
                <FolderGit2 className="size-4" aria-hidden />
                GitHub
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-ink">
                <Briefcase className="size-4" aria-hidden />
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
      {/* Grad-CAM style attention glow */}
      <div aria-hidden className="heat-glow absolute -inset-8 -z-10 lg:-inset-14 rounded-full opacity-55 blur-2xl dark:opacity-80" />

      <div className="glass rounded-[1.75rem] p-2.5 shadow-2xl shadow-black/15 dark:shadow-black/40">
        <div className="relative">
          <SafeImage
            name={heroImage.name}
            ext={heroImage.ext}
            alt={heroImage.alt}
            label={`Portrait of ${name}`}
            loading="eager"
            className="aspect-[4/5] rounded-[1.3rem]"
          >
            {/* Detection-box overlay, a nod to the computer vision work (only shown once the photo loads) */}
            {box && (
              <div aria-hidden className="pointer-events-none absolute" style={box}>
                <span className="absolute left-0 top-0 size-5 rounded-tl-md border-l-2 border-t-2 border-cool" />
                <span className="absolute right-0 top-0 size-5 rounded-tr-md border-r-2 border-t-2 border-cool" />
                <span className="absolute bottom-0 left-0 size-5 rounded-bl-md border-b-2 border-l-2 border-cool" />
                <span className="absolute bottom-0 right-0 size-5 rounded-br-md border-b-2 border-r-2 border-cool" />
                <span className="absolute -top-7 left-0 whitespace-nowrap rounded-md bg-cool px-2 py-0.5 text-[0.72rem] font-semibold text-bg">
                  {heroImage.subjectLabel}
                </span>
              </div>
            )}
          </SafeImage>
        </div>

        <figcaption className="flex items-center gap-3 px-2.5 pb-1.5 pt-3.5">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/12 text-accent">
            <BadgeCheck className="size-5" aria-hidden />
          </span>
          <span className="min-w-0">
            <span className="block text-xs font-medium text-muted">{badge.period}</span>
            <span className="block text-sm font-semibold leading-snug">{badge.title}</span>
          </span>
        </figcaption>
      </div>
    </figure>
  );
}
