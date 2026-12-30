// Lulu's lines as the "Start here" tour guide (Steven, 23 Dec 2026: "start
// here可以增加一个露露导游"). Like the other cat lines they are warm and
// fact-free; the only fact is the next stop's room, read from the museum's
// own record (the work's location in modules.json). Each museum's cats speak
// its local way (PRODUCT.md "05 · Five museums", local flavour).

import type { CatLook } from "@/lib/museums";

export type GuideLines = {
  /** Before the first level. */
  start: string;
  /** On the way: the next stop, e.g. "Room 711" or "Gallery 6". */
  next: (where: string | null, title: string) => string;
  /** All five met. */
  done: string;
};

const LINES: Record<CatLook, GuideLines> = {
  paris: {
    start: "Suivez-moi! Follow my flag: five masterpieces, one a day.",
    next: (where, title) => `Allez! Next stop: ${title}${where ? `, ${where}` : ""}.`,
    done: "Bravo! All five met. The close-ups are open.",
  },
  usa: {
    start: "Follow my flag, folks! Five masterpieces, one a day.",
    next: (where, title) => `Let's go! Next stop: ${title}${where ? `, ${where}` : ""}.`,
    done: "Way to go! All five met. The close-ups are open.",
  },
  florence: {
    start: "Andiamo! Follow my lily flag: five masterpieces, one a day.",
    next: (where, title) => `Avanti! Next stop: ${title}${where ? `, ${where}` : ""}.`,
    done: "Brava! Bravo! All five met. The close-ups are open.",
  },
  beijing: {
    start: "走吧！Let's go! Follow my yellow flag: five treasures, one a day.",
    next: (where, title) => `This way! Next stop: ${title}${where ? `, ${where}` : ""}.`,
    done: "太棒了！Wonderful! All five met.",
  },
  newyork: {
    start: "Hey, follow my flag! Five masterpieces, one a day. Walk this way.",
    next: (where, title) => `Keep moving, folks! Next stop: ${title}${where ? `, ${where}` : ""}.`,
    done: "You made it! All five met. The close-ups are open.",
  },
  amsterdam: {
    start: "Hallo! Follow my flag: five masterpieces, one a day. This way, please.",
    next: (where, title) => `Goed zo! Next stop: ${title}${where ? `, ${where}` : ""}.`,
    done: "Gefeliciteerd! All five met. The close-ups are open.",
  },
  vgm: {
    start: "Hallo! Follow my blossom flag: five paintings from one life.",
    next: (where, title) => `Kom maar! Next stop: ${title}${where ? `, ${where}` : ""}.`,
    done: "Gefeliciteerd! All five met. The rest of his life waits in the book.",
  },
  london: {
    start: "Hello! Follow my flag through the Great Court: five treasures, one a day.",
    next: (where, title) => `This way, please! Next stop: ${title}${where ? `, ${where}` : ""}.`,
    done: "Well done! All five met. The rest of the museum is yours to explore.",
  },
  met: {
    start: "Hello! Follow my flag up the steps: five masterpieces, one a day.",
    next: (where, title) => `Right this way! Next stop: ${title}${where ? `, ${where}` : ""}.`,
    done: "You did it! All five met. The close-ups are open.",
  },
};

export function guideLines(look: CatLook): GuideLines {
  return LINES[look] ?? LINES.paris;
}
