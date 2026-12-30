// The food progress bar (PRODUCT.md "Baguette progress" and "05 · Five
// museums"): the museum's country food along the bottom of a level (baguette,
// long pasta, hot dog, tanghulu, stroopwafels, bagels or a cream tea), with Lulu the silver tabby biting into it.
// Each answered question is one more share eaten: the scalloped bite edge moves
// along and Lulu moves with it, her mouth on the crust. Tied to the same
// `answered` count as "Question n / N", so a resumed level shows the same
// amount eaten. When the count goes up the cat gives one small chomp (a
// one-shot, not on a resumed screen, none under reduced motion). The tanghulu
// has one hawthorn per question, so Lulu eats a whole hawthorn each time.

import { useId, type CSSProperties } from "react";
import { Baguette, LuluBite } from "@/doodles/cats";
import { bagelSvg, creamTeaSvg, hotDogSvg, pastaSvg, stroopwafelSvg, tanghuluLayout, tanghuluSvg } from "@/doodles/foods";
import type { Bar } from "@/lib/museums";
import { useMuseum } from "@/lib/museum-context";

const CAT = 46; // px
const LEAD = Math.round(CAT * 0.6); // room left of the loaf so Lulu fits at 0

const LABEL: Record<Bar, string> = { baguette: "baguette", spaghetti: "spaghetti", "hot-dog": "hot dog", tanghulu: "tanghulu", stroopwafel: "stroopwafels", bagel: "bagels", "cream-tea": "cream tea" };

export default function FoodBar({
  answered,
  total,
  chomp,
  food = "baguette",
}: {
  answered: number;
  total: number;
  chomp?: boolean;
  food?: Bar;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const { cats } = useMuseum();
  const share = total > 0 ? Math.min(answered / total, 1) : 0;
  const done = share >= 1;
  const n = Math.min(answered, total);
  // Where the bite edge sits along the food (0 to 1): the baguette v1 geometry,
  // which the pasta, the hot dog, the stroopwafels, the bagels and the scones share; the tanghulu's first hawthorn left.
  const edge = food === "tanghulu" ? tanghuluLayout(total, n).edge : Math.max(0, (925 * share - 20) / 1000);
  const svg =
    food === "hot-dog" ? hotDogSvg(share, uid, cats === "newyork") : food === "spaghetti" ? pastaSvg(share, uid) : food === "tanghulu" ? tanghuluSvg(total, n, uid) : food === "stroopwafel" ? stroopwafelSvg(share, uid) : food === "bagel" ? bagelSvg(share, uid) : food === "cream-tea" ? creamTeaSvg(share, uid) : "";
  return (
    <div
      role="progressbar"
      aria-label={`Lulu's ${LABEL[food]}: questions answered`}
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={n}
      aria-valuetext={`Lulu has eaten ${n} of ${total} pieces: ${n} of ${total} questions answered`}
      className="relative h-14 overflow-x-clip"
    >
      {!done &&
        (food === "baguette" ? (
          <Baguette
            eaten={share}
            uid={uid}
            className="absolute bottom-0 h-auto"
            style={{ left: LEAD, width: `calc(100% - ${LEAD}px)` }}
          />
        ) : (
          <span
            className="absolute bottom-0 block"
            style={{ left: LEAD, width: `calc(100% - ${LEAD}px)` }}
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        ))}
      <div
        className="absolute top-0"
        style={{ left: `calc(${LEAD}px + (100% - ${LEAD}px) * ${edge} - ${CAT * 0.72}px)` } as CSSProperties}
      >
        <LuluBite key={answered} look={cats} className={`h-[46px] w-[46px] ${chomp ? "m-chomp" : ""}`} />
      </div>
    </div>
  );
}
