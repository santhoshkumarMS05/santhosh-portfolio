import { useState } from 'react';
import { ArrowUpRight, Briefcase, Download, FolderGit2, Mail, Phone, Send } from 'lucide-react';
import { profile } from '../data/portfolio.js';
import { btn } from '../lib/ui.js';
import { Section } from '../components/Layout.jsx';
import CopyEmailButton from '../components/CopyEmailButton.jsx';
import { useToast } from '../components/Toast.jsx';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  return (
    <Section
      id="contact"
      index="06 // Contact"
      title="Let's talk"
      intro="I'm looking for a 6-month full-time internship from December 2026 to May 2027 in AI/ML, Data Science, Data Engineering or SDE roles."
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <ContactCard />
        <ContactForm />
      </div>
    </Section>
  );
}

function ContactCard() {
  const rows = [
    { icon: Phone, label: 'Phone', value: profile.phone, href: profile.phoneHref },
    { icon: FolderGit2, label: 'GitHub', value: 'github.com/santhoshkumarMS05', href: profile.github, external: true },
    { icon: Briefcase, label: 'LinkedIn', value: 'linkedin.com/in/santhosh-kumar-ms', href: profile.linkedin, external: true },
  ];

  return (
    <div className="bento-card self-start rounded-2xl p-2 lg:col-span-5">
      <div className="flex items-center gap-3 rounded-xl p-4">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-accent to-cool text-white shadow-[0_8px_22px_-8px_var(--glow-indigo)]">
          <Mail className="size-5" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[0.7rem] uppercase tracking-wider text-cool">Email</p>
          <a href={`mailto:${profile.email}`} className="block break-all font-semibold transition hover:text-cool">
            {profile.email}
          </a>
        </div>
        <CopyEmailButton email={profile.email} variant="icon" />
      </div>

      <ul className="border-t border-line">
        {rows.map(({ icon: Icon, label, value, href, external }) => (
          <li key={label}>
            <a
              href={href}
              {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
              className="group flex items-center gap-3 rounded-xl p-4 transition hover:bg-surface-2"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-surface-2 text-ink/80 transition group-hover:border-cool/40 group-hover:text-cool">
                <Icon className="size-5" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-mono text-[0.7rem] uppercase tracking-wider text-muted">{label}</span>
                <span className="block truncate font-medium">{value}</span>
              </span>
              <ArrowUpRight className="size-4 shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cool" aria-hidden />
            </a>
          </li>
        ))}
      </ul>

      <div className="m-2 mt-1 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface-2 p-4">
        <p className="text-sm text-muted">Prefer the one-page version?</p>
        <a href={profile.resumeUrl} download="Santhosh_Resume.pdf" className={btn('secondary', 'sm')}>
          <Download className="size-4 text-cool" aria-hidden />
          Download Resume
        </a>
      </div>
    </div>
  );
}

function ContactForm() {
  const toast = useToast();
  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});

  const update = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!values.name.trim()) next.name = 'Enter your name.';
    if (!EMAIL_RE.test(values.email.trim())) next.email = 'Enter a valid email so I can reply.';
    if (values.message.trim().length < 10) next.message = 'Write at least a sentence (10+ characters).';
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(`cf-${Object.keys(next)[0]}`)?.focus();
      return;
    }

    const subject = `Portfolio enquiry from ${values.name.trim()}`;
    const body = `${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    toast('Opening your email app');
  };

  const field =
    'mt-2 block w-full rounded-xl border bg-bg-soft/75 px-4 py-3 text-base text-ink placeholder:text-muted/65 transition focus:outline-none focus:ring-2 focus:ring-cool/35';
  const border = (name) => (errors[name] ? 'border-rose-500 dark:border-rose-400' : 'border-line-strong focus:border-cool');

  return (
    <form noValidate onSubmit={onSubmit} className="bento-card rounded-2xl p-6 sm:p-8 lg:col-span-7" aria-labelledby="cf-title">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 id="cf-title" className="text-xl font-semibold tracking-tight">
          Send a message
        </h3>
        <span className="font-mono text-xs text-cool">mailto://direct</span>
      </div>
      <p className="mt-1 text-sm text-muted">This opens your email app with the message filled in.</p>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="text-sm font-medium">
            Your name
          </label>
          <input
            id="cf-name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={update('name')}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'cf-name-error' : undefined}
            className={`${field} ${border('name')}`}
          />
          {errors.name && <p id="cf-name-error" className="mt-1.5 text-sm text-rose-600 dark:text-rose-400">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="cf-email" className="text-sm font-medium">
            Your email
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={values.email}
            onChange={update('email')}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'cf-email-error' : undefined}
            className={`${field} ${border('email')}`}
          />
          {errors.email && <p id="cf-email-error" className="mt-1.5 text-sm text-rose-600 dark:text-rose-400">{errors.email}</p>}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-message" className="text-sm font-medium">
            Message
          </label>
          <textarea
            id="cf-message"
            name="message"
            rows={5}
            value={values.message}
            onChange={update('message')}
            placeholder="Tell me about the role, team or project."
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'cf-message-error' : undefined}
            className={`${field} ${border('message')} resize-y`}
          />
          {errors.message && <p id="cf-message-error" className="mt-1.5 text-sm text-rose-600 dark:text-rose-400">{errors.message}</p>}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="submit" className={btn('primary', 'md')}>
          <Send className="size-4" aria-hidden />
          Open email draft
        </button>
        <p className="font-mono text-xs text-muted">Goes to {profile.email}</p>
      </div>
    </form>
  );
}
