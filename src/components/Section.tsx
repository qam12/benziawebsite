import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="text-[13px] font-bold tracking-[0.14em] text-coral-text uppercase">{children}</span>;
}

export function Heading({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h2 id={id} className="display-tight text-[clamp(2.2rem,5vw,3.6rem)]">
      {children}
    </h2>
  );
}
