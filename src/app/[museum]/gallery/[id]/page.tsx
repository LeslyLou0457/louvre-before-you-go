import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GalleryWalk from "@/components/GalleryWalk";
import { galleryIds, getGallery } from "@/lib/gallery";
import { getMuseum } from "@/lib/museum-registry";

// Static export: /gallery/01/ … /gallery/15/ and /gallery/beyond/, one painted
// corridor per chapter with a work on view (PRODUCT.md "Gallery walk").
export const dynamicParams = false;

export async function generateStaticParams({ params }: { params: { museum: string } }) {
  return galleryIds(params.museum).map((id) => ({ id }));
}

type Params = { params: Promise<{ museum: string; id: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { museum, id } = await params;
  const t = getMuseum(museum).bookTitle;
  const g = getGallery(id, museum);
  if (!g) return { title: t };
  const c = g.chapter;
  return { title: `Gallery · ${c.appendix ? "Appendix" : `Chapter ${c.id}`}: ${c.title} · ${t}` };
}

export default async function GalleryPage({ params }: Params) {
  const { museum, id } = await params;
  const gallery = getGallery(id, museum);
  if (!gallery) notFound();
  return <GalleryWalk data={gallery} />;
}
