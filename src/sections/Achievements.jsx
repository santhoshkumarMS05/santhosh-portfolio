import { useState } from 'react';
import { Medal, Trophy, Users, ZoomIn } from 'lucide-react';
import { achievements, leadership } from '../data/portfolio.js';
import { Section } from '../components/Layout.jsx';
import SafeImage from '../components/SafeImage.jsx';
import Lightbox from '../components/Lightbox.jsx';

const ICONS = { trophy: Trophy, medal: Medal };

export default function Achievements() {
  const [gallery, setGallery] = useState(null);

  return (
    <Section
      id="achievements"
      index="04 // Recognition"
      title="Achievements & leadership"
      intro="Hackathon results and the role I hold in my department."
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {achievements.map((item) => (
          <AchievementCard
            key={item.id}
            item={item}
            onZoom={(startIndex) => setGallery({ title: `${item.award}, ${item.event}`, images: item.images, startIndex })}
          />
        ))}
      </div>

      <article className="bento-card mt-6 grid grid-cols-1 gap-6 rounded-2xl p-6 sm:p-8 md:grid-cols-[auto_1fr] md:items-start md:gap-8">
        <span className="grid size-14 place-items-center rounded-2xl border border-cool/25 bg-gradient-to-br from-accent/15 to-cool/15 text-cool">
          <Users className="size-6" strokeWidth={1.8} aria-hidden />
        </span>
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="rounded-full border border-accent/35 bg-accent/12 px-3 py-1 font-mono text-xs font-semibold text-accent-text">
              Leadership
            </span>
            <span className="font-mono text-xs text-muted">{leadership.period}</span>
          </div>
          <h3 className="mt-3 text-xl font-semibold tracking-tight sm:text-[1.4rem]">{leadership.role}</h3>
          <p className="mt-1 text-sm font-medium text-ink/75">{leadership.org}</p>
          <p className="mt-3 max-w-3xl leading-relaxed text-muted">{leadership.description}</p>
        </div>
      </article>

      {gallery && <Lightbox {...gallery} onClose={() => setGallery(null)} />}
    </Section>
  );
}

function AchievementCard({ item, onZoom }) {
  const [active, setActive] = useState(0);
  const Icon = ICONS[item.kind] ?? Trophy;
  const image = item.images[active];
  const many = item.images.length > 1;

  return (
    <article className="bento-card group flex flex-col overflow-hidden rounded-2xl">
      <div className="relative border-b border-line bg-bg-soft">
        <button
          type="button"
          onClick={() => onZoom(active)}
          aria-label={`Zoom photo: ${image.caption}`}
          className="relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden"
        >
          <SafeImage
            name={image.name}
            ext={image.ext}
            alt={image.caption}
            label={image.caption}
            position={image.position}
            className="h-full w-full"
            imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span className="glass absolute right-3 top-3 grid size-9 place-items-center rounded-full text-ink shadow-md transition group-hover:border-cool/50 group-hover:text-cool">
            <ZoomIn className="size-4" aria-hidden />
          </span>
        </button>

        {many && (
          <div role="tablist" aria-label={`${item.event} photos`} className="absolute bottom-3 left-3 flex gap-1.5">
            {item.images.map((img, i) => (
              <button
                key={img.name}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Photo ${i + 1}: ${img.caption}`}
                onClick={() => setActive(i)}
                className={`h-10 w-14 overflow-hidden rounded-md border-2 shadow-md transition ${
                  i === active
                    ? 'border-cool ring-2 ring-cool/30'
                    : 'border-white/70 opacity-80 hover:opacity-100 dark:border-white/25'
                }`}
              >
                <SafeImage name={img.name} ext={img.ext} alt="" className="h-full w-full" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cool/30 bg-cool/12 px-3 py-1 font-mono text-xs font-semibold text-cool">
            <Icon className="size-3.5" aria-hidden />
            {item.award}
          </span>
          <span className="font-mono text-xs text-muted">{item.date}</span>
        </div>
        <h3 className="mt-3 text-xl font-semibold tracking-tight sm:text-[1.4rem]">{item.event}</h3>
        <p className="mt-3 leading-relaxed text-muted">{item.description}</p>
        <p className="mt-auto pt-5 font-mono text-xs text-muted">{image.caption}</p>
      </div>
    </article>
  );
}
