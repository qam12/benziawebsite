export type Emote = { id: string; name: string; src: string };

/** Transparent emote images live in /public/emotes. Replace with the original exports for best edges. */
export const emotes: Emote[] = [
  "hype", "facepalm", "rage", "sad", "mad", "yay", "sus", "hmm", "unimpressed", "wink",
].map((name, i) => ({ id: `e${i}`, name, src: `/emotes/e${i}.webp` }));

export const emoteByName = (name: string) => emotes.find((e) => e.name === name) ?? emotes[0];
