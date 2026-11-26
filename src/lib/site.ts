/**
 * Site-wide settings. Edit these values before launch.
 * Anything in [BRACKETS] is a placeholder.
 */
export const site = {
  name: "BANZIA",
  tagline: "Tiny faces. Huge reactions.",
  description:
    "BANZIA designs custom Twitch emotes, sub badges, streamer logos, character art, reference sheets and 3D avatars for creators on Twitch, Kick, YouTube and Discord.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://banzia.vercel.app",
  email: "[YOUR EMAIL]",
  commissionsOpen: true,
  socials: [
    { label: "Twitter / X", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "Discord", href: "#" },
  ],
} as const;

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Playground", href: "#playground" },
  { label: "Packs", href: "#packs" },
  { label: "About", href: "#about" },
] as const;
