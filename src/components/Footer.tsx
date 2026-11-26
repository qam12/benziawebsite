import { Logo } from "./Logo";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-8 sm:px-8">
      <div className="flex flex-col gap-1">
        <Logo />
        <p className="text-sm text-plum">© {new Date().getFullYear()} BANZIA Designs</p>
      </div>
      <nav aria-label="Social" className="flex flex-wrap gap-1">
        {site.socials.map((s) => (
          <a key={s.label} href={s.href} className="rounded-full px-3 py-3 text-sm font-semibold text-[#3D2F36] hover:bg-sand/60">
            {s.label}
          </a>
        ))}
        <a href={`mailto:${site.email}`} className="rounded-full px-3 py-3 text-sm font-semibold text-[#3D2F36] hover:bg-sand/60">
          {site.email}
        </a>
      </nav>
    </footer>
  );
}
