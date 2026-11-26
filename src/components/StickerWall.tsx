"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { artworks, categories, imageSrc, type Category } from "@/lib/portfolio";
import { Lightbox } from "./Lightbox";
import { Heading } from "./Section";

type Filter = "All" | Category;
const tilts = ["sm:-rotate-2", "sm:rotate-[1.5deg]", "sm:-rotate-1", "sm:rotate-2"];

export function StickerWall() {
  const [filter, setFilter] = useState<Filter>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const reduce = useReducedMotion();

  const items = useMemo(
    () => (filter === "All" ? artworks : artworks.filter((a) => a.category === filter)),
    [filter],
  );

  const filters: { label: Filter; count: number }[] = [
    { label: "All", count: artworks.length },
    ...categories.map((c) => ({ label: c, count: artworks.filter((a) => a.category === c).length })),
  ];

  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
        <Heading id="work-title">The sticker wall.</Heading>
        <div role="group" aria-label="Filter work by category" className="flex flex-wrap gap-2">
          {filters.map((f) => {
            const active = f.label === filter;
            return (
              <button
                key={f.label}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f.label)}
                className={`min-h-11 rounded-full px-4 text-sm font-bold ring-2 ring-ink ring-inset transition-colors ${
                  active ? "bg-ink text-cream" : "hover:bg-sand/70"
                }`}
              >
                {f.label}
                <span className={`ml-1.5 text-xs ${active ? "text-cream/70" : "text-plum"}`}>{f.count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.ul layout={!reduce} className="grid grid-cols-1 gap-7 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {items.map((a, k) => (
            <motion.li
              key={a.slug}
              layout={!reduce}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25 }}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(k)}
                aria-label={`Open ${a.title}, ${a.category}`}
                className={`group block w-full rounded-[24px] bg-white p-2.5 pb-3.5 text-left shadow-[0_10px_24px_rgba(26,18,32,0.10)] transition-transform duration-300 hover:scale-[1.03] sm:hover:rotate-0 sm:focus-visible:rotate-0 ${tilts[k % 4]}`}
              >
                <span className="relative block aspect-square overflow-hidden rounded-2xl bg-sand">
                  <Image
                    src={imageSrc(a)}
                    alt={a.alt}
                    fill
                    sizes="(min-width:1280px) 300px, (min-width:1024px) 33vw, (min-width:480px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
                <span className="mt-2.5 flex justify-between gap-2 px-1.5 text-sm font-bold">
                  <span>{a.title}</span>
                  <span className="font-medium text-plum">{a.category}</span>
                </span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <Lightbox
        items={items}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onNavigate={(n) => setOpenIndex(n)}
      />
    </section>
  );
}
