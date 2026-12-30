// What Lulu, the silver tabby cat, says on a level-cleared page (PRODUCT.md "Baguette
// progress"). Warm thanks only: no art facts, nothing about the work, so a
// line can never leak an answer or need a source. One line per level, picked
// from this small pool by the level id, so the same level always says the
// same thing and neighbouring levels usually differ. Each food has its own
// pool, in the museum country's own way of talking (PRODUCT.md "05 · Five
// museums", local flavour); a food with no pool yet uses the baguette's.

import type { Bar } from "./museums";

export const FULL_CAT_LINES = [
  "Thank you for learning something new today. That filled me right up!",
  "Every answer was one more bite. I'm stuffed, and you're a little wiser.",
  "That was the whole baguette! Come back tomorrow and I'll be hungry again.",
  "Crumbs everywhere and a new story in your pocket. A good day's work!",
  "You learned, I munched. A very good deal for both of us.",
  "Full belly, happy cat. Thanks for sharing the learning with me.",
] as const;

/** The NGA's hot dog, said the American way. */
export const HOT_DOG_CAT_LINES = [
  "Thanks for learning something new today. That hit the spot!",
  "Every answer was one more bite. I'm stuffed, and you're a little wiser.",
  "That was the whole hot dog, bun and all! Come back tomorrow and I'll be hungry again.",
  "Crumbs everywhere and a new story in your pocket. Not bad for a day's work!",
  "You learned, I munched. Talk about a great deal.",
  "Full belly, happy cat. Thanks a bunch for sharing the learning with me!",
] as const;

/** The Uffizi's spaghetti, with a little Italian. */
export const SPAGHETTI_CAT_LINES = [
  "Grazie! That pasta was molto buona, and so were your answers.",
  "Every answer was one more strand. I'm stuffed, and you're a little wiser.",
  "That was the whole plate of spaghetti! Come back domani and I'll be hungry again.",
  "Sauce on my whiskers and a new story in your pocket. Che bella giornata!",
  "You learned, I slurped. A very good deal for both of us.",
  "Full belly, happy cat. Grazie mille for sharing the learning with me!",
] as const;

/** The Palace Museum's tanghulu, with a little Chinese. */
export const TANGHULU_CAT_LINES = [
  "谢谢！Every hawthorn was sweet, and so were your answers.",
  "One answer, one candied hawthorn. The whole stick is gone, and you're a little wiser.",
  "That was the whole tanghulu! Come back 明天 and I'll be hungry again.",
  "Sugar on my whiskers and a new story in your pocket. 太好了！",
  "You learned, I crunched. A very good deal for both of us.",
  "Full belly, happy cat. 谢谢 for sharing the learning with me!",
] as const;

/** MoMA's hot dog, with sauerkraut, said the New York way. */
export const NEW_YORK_CAT_LINES = [
  "Thanks! Extra mustard next time?",
  "Every answer was one more bite. I'm stuffed, and you're a little wiser.",
  "That was the whole hot dog, sauerkraut and all! Come back tomorrow and I'll be hungry again.",
  "Mustard on my whiskers and a new story in your pocket. Not bad for a New York minute!",
  "You learned, I munched. Talk about a great deal.",
  "Full belly, happy cat. Thanks a bunch for sharing the learning with me!",
] as const;

/** The Netherlands' stroopwafels, with a little Dutch (the Rijksmuseum mockup, 29 Dec 2026). */
export const STROOPWAFEL_CAT_LINES = [
  "Dank je wel! Next one warm on the coffee cup?",
  "Every answer was one more stroopwafel. I'm stuffed, and you're a little wiser.",
  "That was the whole stack! Come back tomorrow and I'll be hungry again. Tot morgen!",
  "Caramel on my whiskers and a new story in your pocket. Lekker!",
  "You learned, I munched. A very good deal for both of us.",
  "Full belly, happy cat. Dank je wel for sharing the learning with me!",
] as const;

/** New York bagels at The Met (approved mockup, 29 Dec 2026). */
export const BAGEL_CAT_LINES = [
  "Thanks! Everything bagel next time?",
  "Bagels, lox, coffee. New York, I love you.",
  "Every answer was one more bagel. I'm stuffed, and you're a little wiser.",
  "That was the whole dozen and then some! Come back tomorrow and I'll be hungry again.",
  "Sesame seeds on my whiskers and a new story in your pocket. A very New York deal.",
  "Full belly, happy cat. Thanks a bunch for sharing the learning with me!",
] as const;

/** A cream tea at the British Museum (approved mockup, 29 Dec 2026). */
export const CREAM_TEA_CAT_LINES = [
  "Thank you! Jam first or cream first? Both, please.",
  "Scones, jam, cream and a pot of tea. Lovely.",
  "Every answer was one more scone. I'm stuffed, and you're a little wiser.",
  "That was the whole plate and the teapot's still warm! Come back tomorrow and I'll be hungry again.",
  "Clotted cream on my whiskers and a new story in your pocket. Brilliant.",
  "Full belly, happy cat. Cheers for sharing the learning with me!",
] as const;

const POOLS: Partial<Record<Bar, readonly string[]>> = {
  baguette: FULL_CAT_LINES,
  "hot-dog": HOT_DOG_CAT_LINES,
  spaghetti: SPAGHETTI_CAT_LINES,
  tanghulu: TANGHULU_CAT_LINES,
  stroopwafel: STROOPWAFEL_CAT_LINES,
  bagel: BAGEL_CAT_LINES,
  "cream-tea": CREAM_TEA_CAT_LINES,
};

/** `look` "newyork" (MoMA) has its own hot dog lines. */
export function fullCatLine(levelId: string, food: Bar = "baguette", look?: string): string {
  const pool = look === "newyork" ? NEW_YORK_CAT_LINES : (POOLS[food] ?? FULL_CAT_LINES);
  let h = 0;
  for (const ch of levelId) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return pool[h % pool.length];
}
