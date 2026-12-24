"use client";

// The heads of other artists named in this screen's text (PRODUCT.md
// "Character layer"): small, still heads with their names, under the text.
// They never talk or move; the narrator stays the one voice on the stage.

import { Head } from "@/doodles/avatars";
import { isImaginedPortrait } from "@/lib/avatar-ids";
import type { Mention } from "@/lib/mentions";

export default function Mentions({ items }: { items: Mention[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-2" aria-label="Artists named here">
      {items.map((m) => (
        <li key={m.avatar} className="flex items-center gap-2">
          <Head speaker={{ name: m.name, avatar: m.avatar }} size={40} float={false} />
          <span className="font-hand text-base leading-tight text-muted">
            {m.name}
            {isImaginedPortrait(m.avatar) && <span className="block font-sans text-[0.7rem]">Imagined portrait</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}
