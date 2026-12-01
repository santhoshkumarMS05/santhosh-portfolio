import { useState } from 'react';
import { FolderGit2, Images, Maximize2 } from 'lucide-react';
import { projects } from '../data/portfolio.js';
import { btn, pill } from '../lib/ui.js';
import { Section } from '../components/Layout.jsx';
import SafeImage from '../components/SafeImage.jsx';
import Lightbox from '../components/Lightbox.jsx';

export default function Projects() {
  const [gallery, setGallery] = useState(null);

  return (
    <Section
      id="projects"
      title="Featured projects"
      intro="Four systems I designed and built end to end. Open a gallery to see the architecture and screens."
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onOpenGallery={(startIndex) => setGallery({ title: project.name, images: project.images, startIndex })}
          />
        ))}
      </div>

      {gallery && <Lightbox {...gallery} onClose={() => setGallery(null)} />}
    </Section>
  );
}

function ProjectCard({ project, onOpenGallery }) {
  const [active, setActive] = useState(0);
  const { images } = project;
  const image = images[active];
  const many = images.length > 1;

  return (
    <article
      id={`project-${project.id}`}
      className="glass group flex flex-col overflow-hidden rounded-2xl transition duration-300 hover:border-line-strong hover:shadow-2xl hover:shadow-black/10"
    >
      <div className="relative border-b border-line bg-bg-soft">
        <button
          type="button"
          onClick={() => onOpenGallery(active)}
          aria-label={`Open ${project.name} gallery`}
          className="relative block aspect-[16/10] w-full overflow-hidden text-left"
        >
          <SafeImage
            name={image.name}
            ext={image.ext}
            alt={`${project.name}: ${image.caption}`}
            label={`${project.name}: ${image.caption}`}
            fit={image.fit}
            position={image.position}
            className={`h-full w-full ${image.fit === 'contain' ? 'p-3' : ''}`}
            imgClassName="transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <span className="glass absolute right-3 top-3 grid size-9 place-items-center rounded-full text-ink opacity-0 shadow-md transition group-hover:opacity-100">
            <Maximize2 className="size-4" aria-hidden />
          </span>
        </button>

        {many && (
          <div role="tablist" aria-label={`${project.name} images`} className="absolute bottom-3 left-3 flex gap-1.5">
            {images.map((img, i) => (
              <button
                key={img.name}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={img.caption}
                title={img.caption}
                onClick={() => setActive(i)}
                className={`h-9 w-12 overflow-hidden rounded-md border-2 shadow-md transition ${
                  i === active ? 'border-accent' : 'border-white/70 opacity-80 hover:opacity-100 dark:border-white/30'
                }`}
              >
                <SafeImage name={img.name} ext={img.ext} alt="" fit="cover" className="h-full w-full" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-[1.45rem] font-semibold leading-tight tracking-[-0.015em]">{project.name}</h3>
        <p className="mt-1 text-sm font-medium text-ink/65">{project.subtitle}</p>
        <p className="mt-3 text-[0.98rem] leading-relaxed text-ink/85">{project.tagline}</p>

        <ul aria-label="Tech stack" className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <li key={tech} className={pill}>
              {tech}
            </li>
          ))}
        </ul>

        <ul className="mt-6 space-y-3 text-[0.92rem] leading-relaxed text-muted">
          {project.highlights.map((point) => (
            <li key={point} className="flex gap-3">
              <span aria-hidden className="mt-[0.6rem] size-1.5 shrink-0 rounded-full bg-accent" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-2.5 pt-7">
          <a href={project.github} target="_blank" rel="noreferrer" className={btn('secondary', 'sm')}>
            <FolderGit2 className="size-4" aria-hidden />
            View on GitHub
          </a>
          <button type="button" onClick={() => onOpenGallery(active)} className={btn('ghost', 'sm')}>
            <Images className="size-4" aria-hidden />
            View Architecture &amp; Gallery
          </button>
        </div>
      </div>
    </article>
  );
}
