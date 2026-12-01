import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { copyText } from '../lib/clipboard.js';
import { btn } from '../lib/ui.js';
import { useToast } from './Toast.jsx';

/** One-click "Copy email" with toast feedback. variant: 'button' | 'icon' */
export default function CopyEmailButton({ email, variant = 'button', buttonStyle = 'ghost', size = 'md', className = '' }) {
  const toast = useToast();
  const [copied, setCopied] = useState(false);
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const onCopy = async () => {
    const ok = await copyText(email);
    if (ok) {
      setCopied(true);
      toast('Email copied to clipboard');
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } else {
      toast(`Copy not available. Email: ${email}`);
    }
  };

  const Icon = copied ? Check : Copy;

  if (variant === 'icon') {
    return (
      <button
        type="button"
        onClick={onCopy}
        aria-label={copied ? 'Email copied' : 'Copy email address'}
        className={`grid size-10 shrink-0 place-items-center rounded-full border border-line bg-surface-2 text-muted transition hover:border-cool/50 hover:text-cool ${className}`}
      >
        <Icon className={`size-4 ${copied ? 'text-cool' : ''}`} aria-hidden />
      </button>
    );
  }

  return (
    <button type="button" onClick={onCopy} className={btn(buttonStyle, size, className)}>
      <Icon className={`size-4 ${copied ? 'text-cool' : ''}`} aria-hidden />
      {copied ? 'Copied' : 'Copy email'}
    </button>
  );
}
