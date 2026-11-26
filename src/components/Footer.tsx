import { Logo } from "./Logo";
import { site } from "@/lib/site";

const icons = {
  facebook: (
    <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3h2.6V21h3Z" fill="currentColor" />
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
} as const;

function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

const iconButton =
  "flex h-12 w-12 items-center justify-center rounded-full bg-sand/70 text-ink transition hover:-translate-y-0.5 hover:bg-coral-deep hover:text-white";

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-8 sm:px-8">
      <div className="flex flex-col gap-1">
        <Logo />
        <p className="text-sm text-plum">© {new Date().getFullYear()} BANZIA Designs</p>
      </div>
      <nav aria-label="Social" className="flex flex-wrap items-center gap-2">
        {site.socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`BANZIA on ${s.label}`}
            title={s.label}
            className={iconButton}
          >
            <Icon name={s.icon} />
          </a>
        ))}
        <a href={`mailto:${site.email}`} aria-label={`Email BANZIA at ${site.email}`} title={site.email} className={iconButton}>
          <Icon name="mail" />
        </a>
      </nav>
    </footer>
  );
}
