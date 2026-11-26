import Image from "next/image";
import { artworks, categories } from "@/lib/portfolio";
import { Eyebrow, Heading } from "./Section";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-white px-5 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col gap-5">
          <Eyebrow>About BANZIA</Eyebrow>
          <Heading id="about-title">Characters with personality, down to the pixel.</Heading>
          <p className="text-lg leading-relaxed text-plum">
            BANZIA is a character design studio for streamers and online creators. We draw the faces your community
            reacts with, from tiny chat emotes to full illustrations and 3D avatars.
          </p>
          {/* TODO: replace with your own story — who is behind BANZIA, where you are based, how you work. */}
          <p className="text-lg leading-relaxed text-plum">[Add a short paragraph about yourself here.]</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {categories.map((c) => (
              <li key={c} className="rounded-full bg-cream px-4 py-2 text-sm font-bold">
                {c} <span className="font-medium text-plum">· {artworks.filter((a) => a.category === c).length}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-md">
          <div className="absolute inset-[8%] overflow-hidden rounded-[32px] bg-[#70B340] shadow-[0_16px_40px_rgba(26,18,32,0.18)] rotate-3">
            <Image
              src="/work/hooded-emotes.webp"
              alt="Full sheet of BANZIA hooded character emotes"
              fill
              sizes="(min-width:1024px) 420px, 90vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-2 -left-2 w-28 -rotate-6 rounded-[24px] bg-white p-2 shadow-[0_10px_24px_rgba(26,18,32,0.16)] sm:w-32">
            <Image src="/emotes/e9.webp" alt="" width={128} height={128} className="h-auto w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
