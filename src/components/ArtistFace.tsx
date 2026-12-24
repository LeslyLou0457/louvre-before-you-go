// An artist's two faces (PRODUCT.md "Artist index"): the real portrait our
// head is drawn from, a photo of a public-domain work in a gilt frame, and
// our painted head in its ink circle. An imagined head says so under it.
// The wall behind them is the museum's own hall colour (doodles/gallery-style).

import { Avatar } from "@/doodles/avatars";
import type { Artist } from "@/lib/artists";
import { withBase } from "@/lib/paths";

/** Painted head in its frame, or the empty frame while the head isn't drawn. */
export function HeadFrame({ artist, size }: { artist: Artist; size: number }) {
  if (!artist.head) {
    return (
      <span
        className="flex items-center justify-center rounded-full border-2 border-dashed border-[#a8a091] bg-paper text-center text-[10px] font-extrabold uppercase leading-tight tracking-[0.05em] text-muted"
        style={{ width: size, height: size }}
      >
        Head
        <br />
        coming
      </span>
    );
  }
  return <Avatar speaker={{ name: artist.name, avatar: artist.head }} size={size} />;
}

/** Caption line for the portrait: "Self-Portrait, c. 1504–06, Uffizi, Florence". */
export function portraitLine(a: Artist): string {
  const p = a.portrait;
  if (!p) return "";
  return [p.title, p.by, p.date, p.collection].filter((x) => x && x !== "TBD").join(", ");
}

export default function ArtistFace({ artist, wall, trim }: { artist: Artist; wall: string; trim: string }) {
  const p = artist.portrait;
  const photo = p?.file ? p : null;
  return (
    <div className="relative -mx-4 mt-4 px-4 pb-4 pt-5" style={{ background: wall }}>
      <div className="absolute inset-x-0 top-0 h-2" style={{ background: trim }} aria-hidden="true" />
      <div className={`grid items-end gap-4 ${photo ? "grid-cols-2" : "grid-cols-1 justify-items-center"}`}>
        {photo && (
          <figure className="min-w-0">
            <span className="block border-[7px] p-1 shadow-[0_3px_0_#1f1f1f40]" style={{ borderColor: "#b8913f", background: "#fffdf8" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={withBase(photo.file!)} alt={`${artist.name}: ${portraitLine(artist)}`} className="block w-full" />
            </span>
            <figcaption className="mt-1.5 rounded-sm bg-mat/90 px-1.5 py-1 text-[11.5px] leading-snug text-[#3d3a35]">
              <span className="font-extrabold">The real face.</span> {portraitLine(artist)}.
              {photo.posthumous && <span className="block">Made after the artist&apos;s lifetime.</span>}
              {photo.uncertain && <span className="block">Possibly the artist: scholars aren&apos;t sure who it shows.</span>}{" "}
              <a href={photo.commons} target="_blank" rel="noopener noreferrer" className="text-ultramarine underline">
                {photo.credit ? `${photo.credit}, ${photo.licence}` : photo.licence}
              </a>
            </figcaption>
          </figure>
        )}
        <figure className="flex min-w-0 flex-col items-center">
          <HeadFrame artist={artist} size={photo ? 132 : 150} />
          <figcaption className="mt-1.5 rounded-sm bg-mat/90 px-1.5 py-1 text-center text-[11.5px] leading-snug text-[#3d3a35]">
            {!artist.head ? (
              <>Our painted head is still to come.</>
            ) : artist.likeness === "imagined" ? (
              <>
                <span className="font-extrabold">Imagined portrait.</span> No real likeness to draw from, so we painted one in the dress of the time.
              </>
            ) : (
              <>
                <span className="font-extrabold">Our painted head</span>
                {p && !photo ? `, after ${portraitLine(artist)}` : ""}
                {p?.posthumous && !photo ? ", made after the artist's lifetime" : ""}
                {p?.uncertain && !photo ? ", possibly the artist (scholars aren't sure who it shows)" : ""}.
              </>
            )}
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
