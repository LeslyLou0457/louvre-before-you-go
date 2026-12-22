// The tab bar under the book's pages (PRODUCT.md "Structure and navigation":
// "A tab bar with Cover, Map, Contents reaches any module in two taps").
// Shown on the cover, the "Start here" trail, the contents and the chapter
// pages; levels and close-up rounds keep the whole screen.
//
// The map pages and a chapter opened from the map light up the Map tab.

"use client";

import Link from "next/link";
import { ContentsDoodle, CoverDoodle, MapDoodle } from "@/doodles";
import { useMuseumBase } from "@/lib/museum-context";

export type Tab = "cover" | "map" | "contents";

const TABS: { id: Tab; path: string; label: string; Icon: typeof CoverDoodle }[] = [
  { id: "cover", path: "/", label: "Cover", Icon: CoverDoodle },
  { id: "map", path: "/map/", label: "Map", Icon: MapDoodle },
  { id: "contents", path: "/contents/", label: "Contents", Icon: ContentsDoodle },
];


export default function TabBar({ active }: { active: Tab }) {
  const base = useMuseumBase();
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-20 border-t-2 border-ink bg-mat pb-[env(safe-area-inset-bottom,0px)]"
    >
      <ul className="mx-auto grid max-w-[640px]" style={{ gridTemplateColumns: `repeat(${TABS.length}, minmax(0, 1fr))` }}>
        {TABS.map(({ id, path, label, Icon }) => (
          <li key={id}>
            <Link
              href={`${base}${path}`}
              aria-current={id === active ? "page" : undefined}
              className={`flex min-h-[58px] flex-col items-center justify-center font-hand text-lg font-bold leading-tight focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-ultramarine ${
                id === active ? "text-ultramarine" : "text-muted"
              }`}
            >
              <Icon className="h-[26px] w-[26px]" />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
