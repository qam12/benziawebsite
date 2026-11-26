import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Playground } from "@/components/Playground";
import { StickerWall } from "@/components/StickerWall";
import { Packs } from "@/components/Packs";
import { About } from "@/components/About";
import { Commission } from "@/components/Commission";
import { CtaBand } from "@/components/CtaBand";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  description: site.description,
  url: site.url,
  serviceType: ["Custom emote design", "Streamer logo design", "Character illustration", "3D avatar modelling"],
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Playground />
        <StickerWall />
        <Packs />
        <About />
        <CtaBand />
        <Commission />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
