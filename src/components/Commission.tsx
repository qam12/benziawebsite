"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { site } from "@/lib/site";
import { packs } from "@/lib/packs";
import { Eyebrow, Heading } from "./Section";

const services = [
  ...packs.map((p) => `${p.name} pack`),
  "Custom emotes",
  "Streamer logo",
  "Character illustration",
  "Reference sheet",
  "3D model",
  "Not sure yet",
];

type Status = "idle" | "sending" | "sent" | "fallback" | "error";

const field =
  "w-full rounded-2xl border-2 border-sand bg-white px-4 py-3.5 text-base text-ink placeholder:text-plum/60 focus:border-ink focus:outline-none";

export function Commission() {
  const [service, setService] = useState(services[0]);
  const [status, setStatus] = useState<Status>("idle");
  const [mailto, setMailto] = useState("");

  // "Pick <pack>" buttons elsewhere on the page carry data-pack; preselect it here.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-pack]");
      if (el?.dataset.pack) setService(`${el.dataset.pack} pack`);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus("sending");

    const body = `Name: ${data.name}\nEmail: ${data.email}\nService: ${data.service}\nChannel: ${data.channel || "-"}\n\n${data.message}`;
    setMailto(
      `mailto:${site.email}?subject=${encodeURIComponent(`Commission: ${data.service}`)}&body=${encodeURIComponent(body)}`,
    );

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else if (res.status === 503) {
        setStatus("fallback");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("fallback");
    }
  }

  return (
    <section id="commission" aria-labelledby="commission-title" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div className="flex flex-col gap-5">
          <Eyebrow>Start a commission</Eyebrow>
          <Heading id="commission-title">Tell us what your chat needs.</Heading>
          <p className="text-lg leading-relaxed text-plum">
            Share a few details and BANZIA will reply with ideas, timing and a quote.
          </p>
          <div className="mt-2 flex gap-3" aria-hidden>
            {[0, 5, 9].map((n, k) => (
              <div key={n} className={`w-20 rounded-[20px] bg-white p-2 shadow-[0_8px_20px_rgba(26,18,32,0.12)] ${k % 2 ? "rotate-6" : "-rotate-6"}`}>
                <Image src={`/emotes/e${n}.webp`} alt="" width={80} height={80} className="h-auto w-full" />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[32px] bg-white p-6 ring-1 ring-sand sm:p-9">
          <AnimatePresence mode="wait">
            {status === "sent" ? (
              <motion.div
                key="sent"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-4 py-10 text-center"
                role="status"
              >
                <Image src="/emotes/e5.webp" alt="" width={112} height={112} />
                <p className="font-display text-3xl font-extrabold tracking-tight">Message sent!</p>
                <p className="text-plum">BANZIA will get back to you soon.</p>
                <button type="button" onClick={() => setStatus("idle")} className="font-bold text-coral-text underline underline-offset-4">
                  Send another
                </button>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <label className="flex flex-col gap-2 text-sm font-bold">
                  Your name
                  <input name="name" required autoComplete="name" className={field} />
                </label>
                <label className="flex flex-col gap-2 text-sm font-bold">
                  Email
                  <input name="email" type="email" required autoComplete="email" className={field} />
                </label>
                <label className="flex flex-col gap-2 text-sm font-bold sm:col-span-2">
                  What do you need?
                  <select name="service" value={service} onChange={(e) => setService(e.target.value)} className={field}>
                    {services.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>
                <label className="flex flex-col gap-2 text-sm font-bold sm:col-span-2">
                  Your channel or link <span className="font-medium text-plum">(optional)</span>
                  <input name="channel" type="url" placeholder="https://twitch.tv/yourname" className={field} />
                </label>
                <label className="flex flex-col gap-2 text-sm font-bold sm:col-span-2">
                  Tell us about your idea
                  <textarea name="message" required rows={5} className={`${field} resize-y`} placeholder="Characters, colours, vibe, how many emotes…" />
                </label>
                {/* Honeypot: hidden from people, bots fill it in */}
                <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="rounded-full bg-coral-deep py-4 text-lg font-bold text-white transition-transform hover:-translate-y-0.5 disabled:opacity-60 sm:col-span-2"
                >
                  {status === "sending" ? "Sending…" : "Send request"}
                </button>

                <div aria-live="polite" className="sm:col-span-2">
                  {status === "fallback" && (
                    <p className="rounded-2xl bg-butter/40 p-4 text-sm">
                      The form isn’t connected yet.{" "}
                      <a href={mailto} className="font-bold underline underline-offset-4">
                        Send it by email instead
                      </a>
                      .
                    </p>
                  )}
                  {status === "error" && (
                    <p className="rounded-2xl bg-coral/20 p-4 text-sm">
                      Something went wrong. Please check your details, or{" "}
                      <a href={mailto} className="font-bold underline underline-offset-4">
                        email us directly
                      </a>
                      .
                    </p>
                  )}
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
