// TT's line under the countdown sign (PRODUCT.md "Visit countdown and baguette
// progress"): short, warm encouragement for each state of the countdown, with
// no art facts. With a day set, the line turns over with the count, so a
// returning player sees a new one most days.

export type CountdownState = "none" | "days" | "today" | "passed";

type Lines = Record<CountdownState, readonly string[]>;

export const TT_LINES: Lines = {
  none: ["Pick a day and I'll count down with you!", "My paws are ready to hold the sign. Just tell me when!"],
  days: [
    "One level a day, and you'll walk in among old friends.",
    "Every story you learn brings the {museum} a little closer.",
    "I'm counting on my paws. You're doing great!",
    "A small story today, a big trip soon.",
    "Come back tomorrow and I'll flip the sign for you.",
  ],
  today: ["Today's the day! Go say hello to your new old friends.", "Have the best day. I'll wait right here!"],
  passed: ["Welcome back! I hope it was wonderful.", "I missed you! Where shall we count down to next?"],
};

/** TT at the NGA, in American English (PRODUCT.md "05 · Five museums", local flavour). */
export const TT_LINES_USA: Lines = {
  none: ["Pick a day and I'll count down with you!", "Tell me the day and I'll hold the sign. Deal?"],
  days: [
    "One level a day, and you'll walk in among old friends.",
    "Every story you learn brings the {museum} a little closer.",
    "Counting on my paws. You're doing awesome!",
    "A small story today, a big trip to D.C. soon.",
    "Come back tomorrow and I'll flip the sign for you.",
  ],
  today: ["Today's the day! Go say hi to your new old friends.", "Have an awesome day. I'll be right here!"],
  passed: ["Welcome back! I hope it was awesome.", "Missed you! Where to next?"],
};

/** TT at the Uffizi, with a little Italian. */
export const TT_LINES_ITALY: Lines = {
  none: ["Ciao! When's your Uffizi day? I'll save you a gelato.", "Pick a day and I'll count down with you. Va bene?"],
  days: [
    "One level a day, and you'll walk in among old friends.",
    "Every story you learn brings the {museum} a little closer.",
    "Counting on my paws. Bravissimo!",
    "A small story today, a big trip to Florence soon.",
    "Come back domani and I'll flip the sign for you.",
  ],
  today: ["Oggi! Today's the day. Go say ciao to your new old friends.", "Have a bellissima day. I'll wait right here!"],
  passed: ["Bentornato! Welcome back. I hope it was wonderful.", "I missed you! Where shall we count down to next?"],
};

/** TT at the Palace Museum, with a little Chinese, in characters. */
export const TT_LINES_CHINA: Lines = {
  none: ["你好！When's your palace day? I'll keep the tanghulu safe. Mostly.", "Pick a day and I'll count down with you. 好吗？"],
  days: [
    "One level a day, and you'll walk through the gates among old friends.",
    "Every story you learn brings the {museum} a little closer.",
    "Counting on my paws. 加油！",
    "A small story today, a big trip to Beijing soon.",
    "Come back 明天 and I'll flip the sign for you.",
  ],
  today: ["今天！Today's the day. Go say 你好 to your new old friends.", "Have a wonderful day in the palace. I'll wait right here!"],
  passed: ["欢迎回来！Welcome back. I hope it was wonderful.", "I missed you! Where shall we count down to next?"],
};

/** TT at MoMA, the New York way. */
export const TT_LINES_NEW_YORK: Lines = {
  none: ["Hello! When's your MoMA day? I'll guard the hot dog. Mostly.", "Pick a day and I'll count down with you. Deal?"],
  days: [
    "One level a day, and you'll walk in among old friends.",
    "Every story you learn brings {museum} a little closer.",
    "Counting on my paws. You're doing great!",
    "A small story today, a big trip to New York soon.",
    "Come back tomorrow and I'll flip the sign for you.",
  ],
  today: ["Today's the day! Go say hello to your new old friends.", "Have a great day in the big city. I'll be right here!"],
  passed: ["Welcome back! I hope it was the best.", "Missed you! Where to next?"],
};

/** TT at the Rijksmuseum, with a little Dutch (approved mockup, 29 Dec 2026). */
export const TT_LINES_AMSTERDAM: Lines = {
  none: ["Hallo! When's your Rijksmuseum day? I'll guard the stroopwafels. Mostly.", "Pick a day and I'll count down with you. Afgesproken?"],
  days: [
    "One level a day, and you'll walk in among old friends.",
    "Every story you learn brings the {museum} a little closer.",
    "Counting on my paws. Goed zo, you're doing great!",
    "A small story today, a big trip to Amsterdam soon.",
    "Come back tomorrow and I'll flip the sign for you.",
  ],
  today: ["Today's the day! Go say hallo to your new old friends.", "Have a lovely day by the canals. I'll wait right here!"],
  passed: ["Welkom terug! Welcome back. I hope it was wonderful.", "I missed you! Where shall we count down to next?"],
};

/** TT at the Van Gogh Museum: same stroopwafels, his own words about Vincent's letters (approved mockup, 29 Dec 2026). */
export const TT_LINES_VGM: Lines = {
  none: ["Hallo! When's your Van Gogh Museum day? I'll keep the letters warm.", "Pick a day and I'll count down with you, one envelope at a time."],
  days: [
    "One level a day, one more chapter of his life.",
    "Every story you learn brings the {museum} a little closer.",
    "Counting on my paws. Goed zo, you're doing great!",
    "A letter a day, and you'll walk in knowing him.",
    "Come back tomorrow and I'll open the next envelope with you.",
  ],
  today: ["Today's the day! Go say hallo to the sunflowers.", "Have a lovely day with Vincent. I'll wait right here!"],
  passed: ["Welkom terug! Welcome back. I hope it was wonderful.", "I missed you! Where shall we count down to next?"],
};

/** TT at The Met, guarding the bagels (approved mockup, 29 Dec 2026). */
export const TT_LINES_MET: Lines = {
  none: ["Hello! When's your Met day? I'll guard the bagels. Mostly.", "Pick a day and I'll count down with you, all the way up Fifth Avenue."],
  days: [
    "One level a day, and you'll walk up those steps among old friends.",
    "Every story you learn brings the {museum} a little closer.",
    "Counting on my paws. You're doing great!",
    "A small story today, a big day on Fifth Avenue soon.",
    "Come back tomorrow and I'll flip the sign for you.",
  ],
  today: ["Today's the day! Go say hello to your new old friends.", "Have a wonderful day at the Met. Save me a bagel!"],
  passed: ["Welcome back! I hope it was the best.", "I missed you! Where shall we count down to next?"],
};

/** TT at the British Museum, with the kettle on (approved mockup, 29 Dec 2026). */
export const TT_LINES_LONDON: Lines = {
  none: ["Hello! When's your museum day? I'll put the kettle on.", "Pick a day and I'll count down with you, all the way to Bloomsbury."],
  days: [
    "One level a day, and you'll walk up those steps among old friends.",
    "Every story you learn brings the {museum} a little closer.",
    "Counting on my paws. You're doing brilliantly!",
    "A small story today, a big day in London soon.",
    "Come back tomorrow and I'll flip the sign for you.",
  ],
  today: ["Today's the day! Go say hello to your new old friends.", "Have a lovely day at the British Museum. Save me a scone!"],
  passed: ["Welcome back! I hope it was smashing.", "I missed you! Where shall we count down to next?"],
};

const BY_MUSEUM: Record<string, Lines> = { nga: TT_LINES_USA, uffizi: TT_LINES_ITALY, "palace-museum": TT_LINES_CHINA, moma: TT_LINES_NEW_YORK, rijksmuseum: TT_LINES_AMSTERDAM, "van-gogh-museum": TT_LINES_VGM, met: TT_LINES_MET, "british-museum": TT_LINES_LONDON };

/** `callName` fills "{museum}": "Louvre", "National Gallery". */
export function ttLine(state: CountdownState, days = 0, callName = "Louvre", museum = "louvre"): string {
  const pool = (BY_MUSEUM[museum] ?? TT_LINES)[state];
  return pool[Math.abs(days) % pool.length].replace("{museum}", callName);
}
