// The way into the artist index from the cover (PRODUCT.md "Artist index"):
// a row of painted heads, the artists with the most works first, overlapping
// like a crowd at a private view, and one link. The whole card is the link.

import Link from "next/link";
import { Avatar } from "@/doodles/avatars";
import type { IndexArtist } from "@/lib/artist-index";
import { theMuseum } from "@/lib/museums";

export default function ArtistsEntry({ museum, artists, callName, total = 100 }: { museum: string; artists: IndexArtist[]; callName: string; total?: number }) {
  if (!artists.length) return null;
  const faces = artists.filter((a) => a.head).slice(0, 6);
  const names = faces.slice(0, 3).map((a) => a.name);
  return (
    <section aria-labelledby="artists-title" className="mt-7">
      <Link
        href={`/${museum}/artists/`}
        className="block rounded-[18px] border-2 border-ink bg-mat px-4 pb-4 pt-3.5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ultramarine"
      >
        <h2 id="artists-title" className="font-hand text-[1.6rem] font-bold leading-none">
          Meet the artists
        </h2>
        <p className="mt-1 text-[14px] leading-snug text-muted">
          {artists.length} artists made {theMuseum(callName)}&apos;s {total}: {names.join(", ")} and more. Pick a face, see every work of
          theirs in the book.
        </p>
        <span className="mt-3 flex items-center" aria-hidden="true">
          {faces.map((a, i) => (
            <span key={a.id} className={i ? "-ml-3" : ""}>
              <Avatar speaker={{ name: a.name, avatar: a.head! }} size={54} />
            </span>
          ))}
        </span>
        <span className="mt-3 inline-flex min-h-11 items-center font-hand text-lg font-bold text-ultramarine underline">
          Open the artist index&nbsp;→
        </span>
      </Link>
    </section>
  );
}
