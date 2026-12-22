import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { MuseumProvider } from "@/lib/museum-context";
import { getBookMuseums, museumInfo } from "@/lib/museum-registry";

// One book per museum under /<id>/ (PRODUCT.md "05 · Five museums"): every
// museum in content/museums.json with a catalogue gets the same pages.
export const dynamicParams = false;

export function generateStaticParams() {
  return getBookMuseums().map((m) => ({ museum: m.id }));
}

export default async function MuseumLayout({ children, params }: { children: ReactNode; params: Promise<{ museum: string }> }) {
  const { museum } = await params;
  if (!getBookMuseums().some((m) => m.id === museum)) notFound();
  return <MuseumProvider value={museumInfo(museum)}>{children}</MuseumProvider>;
}
