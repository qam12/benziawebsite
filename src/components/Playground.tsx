"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { emotes } from "@/lib/emotes";
import { Eyebrow, Heading } from "./Section";

const sizes = [28, 56, 112] as const;

export function Playground() {
  const [i, setI] = useState(0);
  const cur = emotes[i];

  return (
    <section id="playground" aria-labelledby="playground-title" className="rounded-t-[48px] bg-white px-5 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <div className="flex max-w-2xl flex-col gap-3">
          <Eyebrow>Emote playground</Eyebrow>
          <Heading id="playground-title">See it in chat before you buy.</Heading>
          <p className="text-lg text-plum">Tap an emote to preview it at every Twitch size and in light and dark chat.</p>
        </div>

        <div role="radiogroup" aria-label="Choose an emote" className="flex flex-wrap gap-2.5">
          {emotes.map((e, k) => {
            const active = k === i;
            return (
              <button
                key={e.id}
                type="button"
                role="radio"
                aria-checked={active}
                aria-label={e.name}
                onClick={() => setI(k)}
                className={`h-16 w-16 rounded-[20px] p-2 transition-all sm:h-[72px] sm:w-[72px] ${
                  active ? "scale-105 bg-butter ring-3 ring-ink ring-inset" : "bg-cream hover:-translate-y-1"
                }`}
              >
                <Image src={e.src} alt="" width={56} height={56} className="h-full w-full" />
              </button>
            );
          })}
        </div>

        <div className="grid gap-5 lg:grid-cols-[1fr_1.4fr]">
          <div className="flex min-h-72 flex-col items-center justify-center gap-6 rounded-[28px] bg-cream p-8">
            <div className="flex items-end gap-6">
              {sizes.map((s) => (
                <div key={s} className="flex flex-col items-center gap-2">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={cur.id}
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.6, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 420, damping: 22 }}
                    >
                      <Image src={cur.src} alt={s === 112 ? `${cur.name} emote` : ""} width={s} height={s} style={{ width: s, height: s }} />
                    </motion.div>
                  </AnimatePresence>
                  <span className="text-xs font-medium text-plum">{s}px</span>
                </div>
              ))}
            </div>
            <span className="font-display text-2xl font-extrabold">:{cur.name}:</span>
          </div>

          <div className="flex flex-col gap-3.5">
            <ChatPreview theme="light" emote={cur.src} />
            <ChatPreview theme="dark" emote={cur.src} />
          </div>
        </div>
      </div>
    </section>
  );
}

function ChatPreview({ theme, emote }: { theme: "light" | "dark"; emote: string }) {
  const dark = theme === "dark";
  return (
    <div
      className={`flex flex-1 flex-col justify-center gap-3 rounded-[24px] p-6 ${
        dark ? "bg-ink text-[#F4ECF0]" : "bg-white text-ink ring-1 ring-sand"
      }`}
    >
      <span className={`text-xs font-bold tracking-[0.12em] ${dark ? "text-[#C9B8C2]" : "text-plum"}`}>
        {dark ? "DARK CHAT" : "LIGHT CHAT"} · 28px
      </span>
      <p className="flex flex-wrap items-center gap-2 text-base font-medium">
        <b className={dark ? "text-[#FF8F9C]" : "text-[#1D7A64]"}>{dark ? "pixelpanda" : "ggwp_sam"}</b>
        <span>{dark ? "no way" : "gg everyone"}</span>
        <Image src={emote} alt="" width={28} height={28} className="h-7 w-7" />
        {!dark && <Image src={emote} alt="" width={28} height={28} className="h-7 w-7" />}
      </p>
    </div>
  );
}
