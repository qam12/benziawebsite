export type Pack = {
  name: string;
  price: string;
  blurb: string;
  features: string[];
  featured?: boolean;
  tag: string;
};

/** Replace [YOUR PRICE] before launch. */
export const packs: Pack[] = [
  { name: "Starter", tag: "bg-butter", price: "[YOUR PRICE]", blurb: "A few go-to emotes for a new channel.", features: ["3 custom emotes", "28 / 56 / 112 px exports", "1 round of changes"] },
  { name: "Streamer", tag: "bg-[#FF8F9C]", price: "[YOUR PRICE]", blurb: "The everyday set your chat will use most.", features: ["6 custom emotes", "2 sub badges", "Animated option"], featured: true },
  { name: "Full kit", tag: "bg-mint", price: "[YOUR PRICE]", blurb: "A complete identity for your channel.", features: ["Emotes and badges", "Streamer logo", "Panels and alerts"] },
];
