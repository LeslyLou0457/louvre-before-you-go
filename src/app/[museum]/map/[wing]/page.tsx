import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MuseumMap from "@/components/MuseumMap";
import TabBar from "@/components/TabBar";
import { TAB_BAR_SPACE } from "@/lib/tab-bar-space";
import { getMapData } from "@/lib/map-data";
import { getMuseum } from "@/lib/museum-registry";

// Static wing pages, /map/denon/, /map/sully/, /map/richelieu/ (PRODUCT.md
// "Structure and navigation": Wing): the map zoomed to one wing, its floors
// top floor first, and a floor picked with a #level-1 anchor.
export const dynamicParams = false;

// The map is the Louvre's for now; other museums get theirs with their own map data.
export async function generateStaticParams({ params }: { params: { museum: string } }) {
  if (params.museum !== "louvre") return [];
  return getMapData().wings.map((w) => ({ wing: w.id }));
}

type Params = { params: Promise<{ museum: string; wing: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { museum, wing: id } = await params;
  const t = getMuseum(museum).bookTitle;
  const w = getMapData().wings.find((x) => x.id === id);
  return { title: w ? `${w.name} wing · The map · ${t}` : t };
}

export default async function WingPage({ params }: Params) {
  const id = (await params).wing;
  const data = getMapData();
  const wing = data.wings.find((w) => w.id === id);
  if (!wing) notFound();
  return (
    <main className={`soft-fade ${TAB_BAR_SPACE}`}>
      <MuseumMap data={data} initialWing={wing.id} />
      <TabBar active="map" />
    </main>
  );
}
