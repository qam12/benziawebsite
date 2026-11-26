import { packs } from "@/lib/packs";
import { Eyebrow, Heading } from "./Section";

export function Packs() {
  return (
    <section id="packs" aria-labelledby="packs-title" className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:pb-24">
      <div className="mb-8 flex flex-col gap-3">
        <Eyebrow>Example packs</Eyebrow>
        <Heading id="packs-title">Pick a pack, or go custom.</Heading>
      </div>
      <ul className="grid gap-5 md:grid-cols-3">
        {packs.map((p) => (
          <li
            key={p.name}
            className={`flex flex-col gap-4 rounded-[28px] p-7 sm:p-8 ${
              p.featured ? "bg-ink text-cream" : "bg-white ring-1 ring-sand"
            }`}
          >
            <span className={`self-start rounded-full px-3 py-1.5 text-xs font-bold text-ink ${p.tag}`}>{p.name}</span>
            <span className="font-display text-4xl font-extrabold tracking-[-0.03em]">{p.price}</span>
            <p className={p.featured ? "text-cream/80" : "text-plum"}>{p.blurb}</p>
            <ul className="flex list-disc flex-col gap-1.5 pl-5 font-medium">
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <a
              href="#commission"
              data-pack={p.name}
              className={`mt-auto rounded-full py-4 text-center font-bold transition-transform hover:-translate-y-0.5 ${
                p.featured ? "bg-butter text-ink" : "bg-coral-deep text-white"
              }`}
            >
              Pick {p.name}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
