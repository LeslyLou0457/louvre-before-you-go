import type { Metadata } from "next";
import MuseumMap from "@/components/MuseumMap";
import TabBar from "@/components/TabBar";
import { TAB_BAR_SPACE } from "@/lib/tab-bar-space";
import { getMapData } from "@/lib/map-data";
import { getMuseum } from "@/lib/museum-registry";

type MuseumParams = { params: Promise<{ museum: string }> };

export async function generateMetadata({ params }: MuseumParams): Promise<Metadata> {
  const t = getMuseum((await params).museum).bookTitle;
  return { title: `The map · ${t}` };
}

// The map (PRODUCT.md "The map"): the three wings, tappable.
export default function MapPage() {
  return (
    <main className={`soft-fade ${TAB_BAR_SPACE}`}>
      <MuseumMap data={getMapData()} initialWing={null} />
      <TabBar active="map" />
    </main>
  );
}
