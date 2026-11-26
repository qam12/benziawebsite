"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { imageSrc, type Artwork } from "@/lib/portfolio";

type Props = {
  items: Artwork[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

export function Lightbox({ items, index, onClose, onNavigate }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const open = index !== null && items[index] !== undefined;
  const art = open ? items[index] : null;

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
      lastFocus.current?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((index + 1) % items.length);
      if (e.key === "ArrowLeft") onNavigate((index - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, items.length, onClose, onNavigate]);

  const step = (d: number) => index !== null && onNavigate((index + d + items.length) % items.length);

  return (
    <AnimatePresence>
      {art && index !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={art.title}
          className="fixed inset-0 z-[90] flex flex-col bg-ink/95 p-4 backdrop-blur-sm sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <div className="flex items-center justify-between gap-4 text-cream" onClick={(e) => e.stopPropagation()}>
            <div className="min-w-0">
              <p className="truncate font-display text-xl font-extrabold sm:text-2xl">{art.title}</p>
              <p className="text-sm text-cream/70">
                {art.category} · {index + 1} / {items.length}
              </p>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-cream text-ink"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <div className="relative my-4 flex-1">
            <motion.div
              key={art.slug}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.4}
              onDragEnd={(_, info) => {
                if (info.offset.x < -80) step(1);
                else if (info.offset.x > 80) step(-1);
              }}
            >
              <Image
                src={imageSrc(art)}
                alt={art.alt}
                fill
                sizes="100vw"
                draggable={false}
                className="object-contain select-none"
                onClick={(e) => e.stopPropagation()}
              />
            </motion.div>
          </div>

          <div className="flex justify-center gap-3" onClick={(e) => e.stopPropagation()}>
            <NavButton label="Previous" onClick={() => step(-1)} d="M15 6l-6 6 6 6" />
            <NavButton label="Next" onClick={() => step(1)} d="M9 6l6 6-6 6" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function NavButton({ label, onClick, d }: { label: string; onClick: () => void; d: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid h-12 w-12 place-items-center rounded-full bg-cream/15 text-cream transition-colors hover:bg-cream hover:text-ink"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d={d} />
      </svg>
    </button>
  );
}
