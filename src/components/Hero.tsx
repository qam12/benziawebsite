"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ChatWindow } from "./ChatWindow";
import { emoteByName } from "@/lib/emotes";
import { site } from "@/lib/site";

const stickers = [
  { name: "yay", className: "-left-2 top-0 w-24 lg:w-28", rotate: -8, delay: 0 },
  { name: "rage", className: "right-0 top-36 w-20 lg:w-24", rotate: 7, delay: 0.6 },
  { name: "wink", className: "left-2 bottom-8 w-20 lg:w-24", rotate: 5, delay: 1.2 },
];

export function Hero() {
  const reduce = useReducedMotion();
  const fadeUp = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-8 sm:px-8 lg:grid-cols-2 lg:pb-28">
      <div className="flex flex-col gap-6">
        {site.commissionsOpen && (
          <motion.span {...fadeUp(0)} className="self-start rounded-full bg-butter px-3.5 py-2 text-[13px] font-bold">
            ✦ Commissions open
          </motion.span>
        )}
        <motion.h1 {...fadeUp(1)} className="display-tight text-[clamp(3.2rem,8vw,6rem)]">
          Tiny faces.
          <br />
          <span className="text-coral-deep">Huge</span> reactions.
        </motion.h1>
        <motion.p {...fadeUp(2)} className="max-w-md text-lg leading-relaxed text-plum">
          Custom emotes, badges and characters your community will actually spam. Made by BANZIA for Twitch, Kick,
          YouTube and Discord.
        </motion.p>
        <motion.div {...fadeUp(3)} className="flex flex-wrap gap-3">
          <a
            href="#commission"
            className="rounded-full bg-coral-deep px-7 py-4 font-bold text-white transition-transform hover:-translate-y-0.5"
          >
            Get your emotes
          </a>
          <a
            href="#playground"
            className="rounded-full px-7 py-4 font-bold ring-2 ring-ink ring-inset transition-colors hover:bg-ink hover:text-cream"
          >
            Try the playground
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="relative h-[460px] sm:h-[520px]"
      >
        <div className="absolute inset-0 sm:inset-x-10 sm:top-8">
          <ChatWindow />
        </div>
        {stickers.map((s) => {
          const e = emoteByName(s.name);
          return (
            <motion.div
              key={s.name}
              aria-hidden
              className={`absolute hidden rounded-[24px] bg-white p-2 shadow-[0_10px_24px_rgba(26,18,32,0.16)] sm:block ${s.className}`}
              style={{ rotate: s.rotate }}
              animate={reduce ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: s.delay }}
            >
              <Image src={e.src} alt="" width={112} height={112} priority className="h-auto w-full" />
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
