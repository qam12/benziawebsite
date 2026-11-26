export const categories = ["Emotes", "Logos", "Characters", "Ref sheets", "3D"] as const;
export type Category = (typeof categories)[number];

export type Artwork = {
  slug: string;
  title: string;
  category: Category;
  width: number;
  height: number;
  alt: string;
};

/**
 * Portfolio pieces, in display order. Images live in /public/work/<slug>.webp.
 * To add a piece: drop a .webp in /public/work and add an entry here.
 */
export const artworks: Artwork[] = [
  { slug: "hooded-emotes", title: "Hooded emote set", category: "Emotes", width: 1400, height: 1400, alt: "Ten chibi emotes of a hooded character with glowing yellow eyes" },
  { slug: "astardust-bunny", title: "Astardust Bunny", category: "Logos", width: 1400, height: 1400, alt: "Streamer logo of a purple-haired bunny girl with the name Astardust Bunny" },
  { slug: "tintin", title: "Tintin", category: "Ref sheets", width: 1400, height: 1400, alt: "Reference sheet of a red and white fox character" },
  { slug: "blue-chibi-sheet", title: "Blue chibi turnaround", category: "Ref sheets", width: 1400, height: 776, alt: "Chibi turnaround sheet of a blue-haired character with a katana" },
  { slug: "sharp-shadow", title: "Sharp Shadow", category: "Logos", width: 1125, height: 1008, alt: "Streamer logo of an armoured red and black warrior titled Sharp Shadow" },
  { slug: "winged-angel-3d", title: "Winged angel", category: "3D", width: 1128, height: 1400, alt: "3D model of a white-haired angel with blue feathered wings" },
  { slug: "pink-fox", title: "Pink fox", category: "Ref sheets", width: 1400, height: 974, alt: "Reference sheet of a pink and white fox in a hoodie" },
  { slug: "desert-dancer", title: "Desert dancer", category: "Characters", width: 1400, height: 1400, alt: "Illustration of a blonde dancer in purple silks and gold jewellery" },
  { slug: "tiger-avatar-3d", title: "Tiger avatar", category: "3D", width: 1400, height: 788, alt: "3D blue tiger avatar in a T-pose" },
  { slug: "the-system-is-a-joke", title: "The System Is A Joke", category: "Logos", width: 1400, height: 1400, alt: "Streamer logo with three fantasy characters in a circular frame" },
  { slug: "virgil", title: "Virgil", category: "Ref sheets", width: 1280, height: 838, alt: "Reference sheet of a black and gold canine character named Virgil" },
  { slug: "dragonguy", title: "DragonGuy", category: "Logos", width: 1400, height: 1400, alt: "Streamer logo of a violet-haired girl titled DragonGuy" },
  { slug: "smug-rocks", title: "Smug Rocks", category: "Logos", width: 1400, height: 1400, alt: "Streamer logo of a red-haired cat girl titled Smug Rocks" },
  { slug: "moonlit-dragon", title: "Moonlit dragon", category: "Characters", width: 1400, height: 788, alt: "Black dragon and a winged character under a full moon with pumpkins" },
  { slug: "twin-wings-3d", title: "Twin wings", category: "3D", width: 1400, height: 788, alt: "3D avatar with one white wing and one black wing" },
  { slug: "steel", title: "Steel", category: "Logos", width: 1400, height: 1400, alt: "Red demon character on a gold-framed Steel badge" },
  { slug: "violet-portrait", title: "Violet portrait", category: "Characters", width: 1400, height: 1400, alt: "Painted portrait of a woman with violet and pink hair" },
  { slug: "vesper", title: "Vesper", category: "Ref sheets", width: 1179, height: 503, alt: "Reference sheet of a red and black wolf character named Vesper" },
  { slug: "cathedral", title: "Cathedral hall", category: "Characters", width: 1400, height: 787, alt: "Character standing in a golden cathedral hall" },
  { slug: "spider", title: "Spider queen", category: "Characters", width: 1059, height: 1400, alt: "Teal spider-bodied character hanging in a web" },
  { slug: "graveyard-3d", title: "Graveyard avatar", category: "3D", width: 1400, height: 788, alt: "3D avatar standing in a moonlit graveyard" },
  { slug: "outfit-sheet", title: "Outfit breakdown", category: "Ref sheets", width: 1400, height: 777, alt: "Outfit breakdown sheet with jacket, trousers, boots and accessories" },
  { slug: "shadow-chibi-sheet", title: "Shadow chibi", category: "Ref sheets", width: 1280, height: 720, alt: "Chibi reference sheet of a dark-haired character with horns" },
  { slug: "tav-the-wolf", title: "Tav the Wolf", category: "Ref sheets", width: 607, height: 341, alt: "Reference sheet of a black and red wolf named Tav" },
];

export const imageSrc = (a: Artwork) => `/work/${a.slug}.webp`;
