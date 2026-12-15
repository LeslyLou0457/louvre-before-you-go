import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GalleryWalk from "@/components/GalleryWalk";
import { galleryIds, getGallery } from "@/lib/gallery";

// Static export: /gallery/01/ … /gallery/15/ and /gallery/beyond/, one painted
// corridor per chapter with a work on view (PRODUCT.md "Gallery walk").
export const dynamicParams = false;

export function generateStaticParams() {
  return galleryIds().map((id) => ({ id }));
}

type Params = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const g = getGallery((await params).id);
  if (!g) return { title: "Louvre Before You Go" };
  const c = g.chapter;
  return { title: `Gallery · ${c.appendix ? "Appendix" : `Chapter ${c.id}`}: ${c.title} · Louvre Before You Go` };
}

export default async function GalleryPage({ params }: Params) {
  const gallery = getGallery((await params).id);
  if (!gallery) notFound();
  return <GalleryWalk data={gallery} />;
}
