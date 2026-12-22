"use client";

// Which museum's book a page belongs to (PRODUCT.md "05 · Five museums":
// each museum is its own book under its own path). Set once by
// src/app/[museum]/layout.tsx; client components read it to build their
// links (`${base}/chapter/09/`) and to name the museum in their copy.
// The default is the Louvre, for pages outside a museum (the 404 page).

import { createContext, useContext, type ReactNode } from "react";
import type { Bar, CatLook } from "./museums";

export type MuseumInfo = {
  id: string;
  /** "The Louvre", "National Gallery of Art". */
  name: string;
  /** "Louvre", "NGA". */
  shortName: string;
  /** Title on the cover and in page titles: "Louvre Before You Go". */
  bookTitle: string;
  /** In running text, after "the": "Louvre", "National Gallery". */
  callName: string;
  bar: Bar;
  /** The gallery walk's architecture (doodles/gallery-style): "louvre-palace", "nga-classical". */
  architecture: string;
  /** What narrators say hello with: "Bonjour!" at the Louvre, "Hello!" at the NGA. */
  greeting: string;
  /** How Lesly, TT and Lulu dress here (doodles/cats3 `CatLook`). */
  cats: CatLook;
};

export const LOUVRE_INFO: MuseumInfo = {
  id: "louvre",
  name: "The Louvre",
  shortName: "Louvre",
  bookTitle: "Louvre Before You Go",
  callName: "Louvre",
  bar: "baguette",
  architecture: "louvre-palace",
  greeting: "Bonjour!",
  cats: "paris",
};

const Ctx = createContext<MuseumInfo>(LOUVRE_INFO);

export function MuseumProvider({ value, children }: { value: MuseumInfo; children: ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useMuseum(): MuseumInfo {
  return useContext(Ctx);
}

/** "/louvre", "/nga": the museum's path, without the trailing slash. */
export function useMuseumBase(): string {
  return `/${useContext(Ctx).id}`;
}
