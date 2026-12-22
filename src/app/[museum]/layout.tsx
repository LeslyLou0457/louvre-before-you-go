import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { MuseumProvider } from "@/lib/museum-context";
import { getBookMuseums, getMuseum, museumInfo } from "@/lib/museum-registry";

// One book per museum under /<id>/ (PRODUCT.md "05 · Five museums"): every
// museum in content/museums.json with a catalogue gets the same pages.
// Each page lists its own params, museum included (lib/museum-registry
// bookParams), so a museum with no levels yet simply has no level pages.
export const dynamicParams = false;

/** Each book's own description, naming its museum (pages set their own titles). */
export async function generateMetadata({ params }: { params: Promise<{ museum: string }> }): Promise<Metadata> {
  const m = getMuseum((await params).museum);
  return { description: `Duolingo for art history. Five minutes a day, one small story about one ${m.callName} masterpiece.` };
}

export default async function MuseumLayout({ children, params }: { children: ReactNode; params: Promise<{ museum: string }> }) {
  const { museum } = await params;
  if (!getBookMuseums().some((m) => m.id === museum)) notFound();
  return <MuseumProvider value={museumInfo(museum)}>{children}</MuseumProvider>;
}
