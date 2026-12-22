import type { Metadata } from "next";
import Link from "next/link";
import MuseumMap from "@/components/MuseumMap";
import TabBar from "@/components/TabBar";
import { TAB_BAR_SPACE } from "@/lib/tab-bar-space";
import { getMapData } from "@/lib/map-data";
import { getMuseum, bookParams } from "@/lib/museum-registry";

export const generateStaticParams = bookParams;

type MuseumParams = { params: Promise<{ museum: string }> };

export async function generateMetadata({ params }: MuseumParams): Promise<Metadata> {
  const t = getMuseum((await params).museum).bookTitle;
  return { title: `The map · ${t}` };
}

// The map (PRODUCT.md "The map"): the three wings, tappable. Only the Louvre
// has its drawing so far; another museum's map comes with its own building
// ("05 · Five museums", build order), and until then this page says so.
export default async function MapPage({ params }: MuseumParams) {
  const { museum } = await params;
  if (museum !== "louvre") {
    return (
      <main className={`soft-fade pt-8 ${TAB_BAR_SPACE}`}>
        <h1 className="font-hand text-[2.25rem] font-bold leading-none">The map</h1>
        <p className="mt-3 wobbly-alt border-2 border-ink bg-mat px-5 py-4">
          The map of this museum is being drawn. Until then, the contents list every chapter with its building, floor
          and gallery numbers.
        </p>
        <Link href={`/${museum}/contents/`} className="btn-primary mt-5 w-full">
          Open the contents
        </Link>
        <TabBar active="map" />
      </main>
    );
  }
  return (
    <main className={`soft-fade ${TAB_BAR_SPACE}`}>
      <MuseumMap data={getMapData()} initialWing={null} />
      <TabBar active="map" />
    </main>
  );
}
