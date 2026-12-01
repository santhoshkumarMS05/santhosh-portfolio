import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { asset } from '../lib/asset.js';

const EXTENSIONS = ['png', 'jpg', 'jpeg', 'webp'];

// Remembers which URL worked (or that nothing did) per image name, so the
// same image is never probed twice — e.g. card preview and gallery.
const resolved = new Map();

function candidateUrls(name, ext) {
  const order = ext ? [ext, ...EXTENSIONS.filter((e) => e !== ext)] : EXTENSIONS;
  return order.map((e) => asset(`images/${name}.${e}`));
}

/**
 * Loads /images/<name>.<ext>, trying .png → .jpg → .jpeg → .webp (with `ext` first
 * when given). If every format is missing it renders a styled placeholder instead
 * of a broken-image icon.
 *
 * Props: name, ext?, alt, label?, fit ('cover' | 'contain'), position?, className?,
 *        imgClassName?, loading?, children? (overlay rendered only after the image loads)
 */
export default function SafeImage(props) {
  // Re-mount when the image changes so the fallback chain restarts cleanly.
  return <SafeImageInner key={`${props.name}:${props.ext ?? ''}`} {...props} />;
}

function SafeImageInner({
  name,
  ext,
  alt = '',
  label,
  fit = 'cover',
  position = 'center',
  className = '',
  imgClassName = '',
  loading = 'lazy',
  children,
}) {
  const known = resolved.get(name);
  const [urls] = useState(() => (known ? [known] : candidateUrls(name, ext)));
  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState(known === null ? 'missing' : 'loading');

  if (status === 'missing') {
    return <ImagePlaceholder name={name} label={label ?? alt} className={className} />;
  }

  const handleError = () => {
    if (index < urls.length - 1) {
      setIndex((i) => i + 1);
    } else {
      resolved.set(name, null);
      setStatus('missing');
    }
  };

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {status === 'loading' && <div aria-hidden className="absolute inset-0 animate-pulse bg-surface-2" />}
      <img
        src={urls[index]}
        alt={alt}
        loading={loading}
        decoding="async"
        draggable={false}
        onLoad={() => {
          resolved.set(name, urls[index]);
          setStatus('loaded');
        }}
        onError={handleError}
        style={{ objectPosition: position }}
        className={`h-full w-full transition-opacity duration-500 ${
          fit === 'contain' ? 'object-contain' : 'object-cover'
        } ${status === 'loaded' ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
      />
      {status === 'loaded' && children}
    </div>
  );
}

export function ImagePlaceholder({ name, label, className = '' }) {
  return (
    <div
      role="img"
      aria-label={label ? `${label} (image not added yet)` : 'Image not added yet'}
      className={`relative grid place-items-center overflow-hidden bg-surface-2 ${className}`}
    >
      <div aria-hidden className="ph-pattern absolute inset-0" />
      <div aria-hidden className="absolute left-1/2 top-1/2 size-28 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-2xl border border-line" />
      <div className="relative flex max-w-[16rem] flex-col items-center gap-3 px-6 text-center">
        <span className="grid size-12 place-items-center rounded-2xl border border-line-strong bg-bg/80 text-muted shadow-sm backdrop-blur">
          <ImageIcon className="size-5" aria-hidden />
        </span>
        {label && <span className="text-sm font-medium leading-snug text-balance text-ink/80">{label}</span>}
        {import.meta.env.DEV && (
          <code className="break-all text-[0.7rem] text-muted">public/images/{name}.png | .jpg | .webp</code>
        )}
      </div>
    </div>
  );
}
