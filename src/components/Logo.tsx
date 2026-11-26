type Props = { className?: string; title?: string };

/** The BANZIA chat-bubble mark. Decorative unless a title is given. */
export function LogoMark({ className, title }: Props) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path
        fill="#FF5C5C"
        d="M20 8 H80 Q92 8 92 20 V72 Q92 84 80 84 H38 L22 96 L24 84 H20 Q8 84 8 72 V20 Q8 8 20 8 Z"
      />
      <path
        fill="none"
        stroke="#FFF4E6"
        strokeWidth={11}
        strokeLinejoin="round"
        strokeLinecap="round"
        d="M33 22 V70 M33 22 H50 a11.5 11.5 0 0 1 0 23 H33 M33 46 H53 a12 12 0 0 1 0 24 H33"
      />
      <path fill="#FFD23F" d="M78 10 L81 19 L90 22 L81 25 L78 34 L75 25 L66 22 L75 19 Z" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-9 w-9" />
      <span className="font-display text-2xl font-extrabold tracking-[-0.03em] text-ink">banzia</span>
    </span>
  );
}
