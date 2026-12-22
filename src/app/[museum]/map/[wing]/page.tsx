import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MuseumMap from "@/components/MuseumMap";
import TabBar from "@/components/TabBar";
import { TAB_BAR_SPACE } from "@/lib/tab-bar-space";
import { getMapData, mappedMuseums } from "@/lib/map-data";
import { getBookMuseums, getMuseum } from "@/lib/museum-registry";

// Static wing pages, /map/denon/, /map/sully/, /map/richelieu/ (PRODUCT.md
// "Structure and navigation": Wing), and the NGA's /map/west/, /map/east/:
// the map zoomed to one wing or building, its floors top floor first, and a
// floor picked with a #level-1 anchor.
export const dynamicParams = false;

// Every museum with a map drawing (lib/map-data) and a book.
export function generateStaticParams() {
  const mapped = mappedMuseums();
  return getBookMuseums()
    .filter((m) => mapped.includes(m.id))
    .flatMap((m) => getMapData(m.id).wings.map((w) => ({ museum: m.id, wing: w.id })));
}

type Params = { params: Promise<{ museum: string; wing: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { museum, wing: id } = await params;
  const t = getMuseum(museum).bookTitle;
  const w = getMapData(museum).wings.find((x) => x.id === id);
  return { title: w ? `${w.fullName} · The map · ${t}` : t };
}

export default async function WingPage({ params }: Params) {
  const { museum, wing: id } = await params;
  const data = getMapData(museum);
  const wing = data.wings.find((w) => w.id === id);
  if (!wing) notFound();
  return (
    <main className={`soft-fade ${TAB_BAR_SPACE}`}>
      <MuseumMap data={data} initialWing={wing.id} />
      <TabBar active="map" />
    </main>
  );
}
