import Image from "next/image";

/*
 * BANZIA brand logo. Source files live in /public/brand:
 *  - banzia-logo-original.png  the untouched original artwork
 *  - banzia-mark.png           the B mark, cut out of the black background (colours unchanged)
 *  - banzia-wordmark.png       the BANZIA / DESIGNS lettering, used as a mask so it can take the
 *                              site's ink colour on light backgrounds (the original is white on black)
 */

const WORDMARK_RATIO = 1073 / 294; // width / height of the original lettering

type MarkProps = { className?: string; title?: string };

/** The B mark. Decorative unless a title is given. */
export function LogoMark({ className = "h-10 w-auto", title }: MarkProps) {
  return (
    <Image
      src="/brand/banzia-mark.png"
      alt={title ?? ""}
      aria-hidden={title ? undefined : true}
      width={211}
      height={320}
      priority
      className={className}
    />
  );
}

/** The BANZIA / DESIGNS lettering, coloured with the current text colour. */
export function Wordmark({ className = "h-8 text-ink" }: { className?: string }) {
  const mask = "url(/brand/banzia-wordmark.png) center / contain no-repeat";
  return (
    <span
      aria-hidden
      className={`block bg-current ${className}`}
      style={{ aspectRatio: WORDMARK_RATIO, mask, WebkitMask: mask }}
    />
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-11 w-auto" />
      <Wordmark className="h-8 text-ink" />
      <span className="sr-only">BANZIA Designs</span>
    </span>
  );
}
