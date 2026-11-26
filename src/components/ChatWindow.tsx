"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { emoteByName } from "@/lib/emotes";

type Msg = { user: string; color: string; text: string; emote: string };

const script: Msg[] = [
  { user: "pixelpanda", color: "#C2283A", text: "that clutch was insane", emote: "yay" },
  { user: "ggwp_sam", color: "#1D7A64", text: "lmaooo", emote: "facepalm" },
  { user: "nightowl", color: "#6B3FA0", text: "wait what just happened", emote: "unimpressed" },
  { user: "modbot", color: "#3D2F36", text: "welcome to the stream!", emote: "wink" },
  { user: "kirra", color: "#B0570B", text: "RIGGED", emote: "rage" },
  { user: "pixelpanda", color: "#C2283A", text: "one more round", emote: "hype" },
  { user: "lofi_lin", color: "#1D7A64", text: "im not crying you are", emote: "sad" },
  { user: "tanko", color: "#6B3FA0", text: "chat is cooked", emote: "sus" },
  { user: "ggwp_sam", color: "#1D7A64", text: "hmm suspicious", emote: "hmm" },
  { user: "kirra", color: "#B0570B", text: "LETS GOOO", emote: "yay" },
  { user: "nightowl", color: "#6B3FA0", text: "no way", emote: "mad" },
];

const VISIBLE = 9;

export function ChatWindow() {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(VISIBLE);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setCount((c) => c + 1), 1700);
    return () => window.clearInterval(id);
  }, [reduce]);

  const lines = Array.from({ length: VISIBLE }, (_, i) => {
    const n = count - VISIBLE + i;
    return { key: n, ...script[n % script.length] };
  });

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[28px] bg-ink shadow-[0_24px_48px_rgba(26,18,32,0.25)]">
      <div className="flex items-center justify-between border-b border-[#3A2C36] px-5 py-4">
        <span className="text-xs font-bold tracking-[0.1em] text-cream">STREAM CHAT</span>
        <span className="rounded-md bg-coral px-2 py-1 text-[11px] font-bold text-ink">LIVE</span>
      </div>
      <ul className="flex flex-1 flex-col justify-end gap-0.5 overflow-hidden px-5 py-2" aria-label="Example stream chat">
        <AnimatePresence initial={false}>
          {lines.map((m) => {
            const e = emoteByName(m.emote);
            return (
              <motion.li
                key={m.key}
                layout={!reduce}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="flex items-center gap-2 py-1.5 text-[15px] font-medium text-[#F4ECF0]"
              >
                <span className="rounded-[5px] bg-cream px-1.5 font-bold" style={{ color: m.color }}>
                  {m.user}
                </span>
                <span className="truncate">{m.text}</span>
                <Image src={e.src} alt={`:${e.name}:`} width={28} height={28} className="h-7 w-7 shrink-0" />
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
      <div className="m-3.5 rounded-2xl bg-chat px-4 py-3 text-sm text-[#B9A9B2]" aria-hidden>
        Send a message…
      </div>
    </div>
  );
}
