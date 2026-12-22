import type { Metadata } from "next";
import Link from "next/link";
import { HOME_FOOD_SVG, WORLD_MAP_BOX, WORLD_MAP_SVG, projectPin } from "@/doodles/home-art";
import { getBook } from "@/lib/catalogue";
import { getMuseums } from "@/lib/museum-registry";
import type { Museum } from "@/lib/museums";

export const metadata: Metadata = {
  title: "Museum Before You Go",
  description: "Pick a museum. Meet 100 of its masterpieces, and the stories behind them, before you go.",
};

// The world map home (PRODUCT.md "05 · Five museums"): a schematic map with a
// pin per museum, and the museums listed below it in the registry's order.
// Only a live museum opens; the others say when they come.

/** Where each pin's name sits beside its dot, so close pins don't collide. */
const LABEL_OFFSET: Record<string, { dx: string; dy: string }> = {
  louvre: { dx: "-58px", dy: "-26px" },
  uffizi: { dx: "8px", dy: "6px" },
  nga: { dx: "-40px", dy: "10px" },
  moma: { dx: "-6px", dy: "-28px" },
  "palace-museum": { dx: "-96px", dy: "-30px" },
};

/** The row titles from the approved mockup: the short name, spelled out where it is only initials. */
const rowTitle = (m: Museum) => (m.id === "nga" ? m.name : m.shortName);

function statusLine(m: Museum, ready: Record<string, string>): string {
  if (m.status === "live") return ready[m.id] ?? "Open";
  return m.status === "next" ? "Coming next" : "Coming soon";
}

export default function Home() {
  const museums = getMuseums();
  const works = getBook().chapters.flatMap((c) => c.works);
  const ready: Record<string, string> = {
    louvre: `${works.filter((w) => w.level).length} of ${works.length} works ready`,
  };

  return (
    <main className="soft-fade pb-10 pt-7">
      <header>
        <h1 className="font-hand text-[2.2rem] font-bold leading-none">Museum Before You Go</h1>
        <p className="mt-2 text-[16px] leading-[1.6] text-[#1f1f1f]">
          Pick a museum. Meet 100 of its masterpieces, and the stories behind them, before you go.
        </p>
      </header>

      <figure className="mt-5">
        <div
          className="relative overflow-hidden border-2 border-ink bg-[#C9DCE0]"
          style={{ borderRadius: "16px 20px 15px 18px" }}
        >
          <div aria-hidden="true" dangerouslySetInnerHTML={{ __html: WORLD_MAP_SVG }} />
          {museums.map((m) => {
            const p = projectPin(m.pin.lon, m.pin.lat);
            const left = `${((p.x / WORLD_MAP_BOX.w) * 100).toFixed(2)}%`;
            const top = `${((p.y / WORLD_MAP_BOX.h) * 100).toFixed(2)}%`;
            const off = LABEL_OFFSET[m.id] ?? { dx: "6px", dy: "6px" };
            const live = m.status === "live";
            const label = (
              <span
                className="absolute whitespace-nowrap border-[1.5px] border-ink bg-[#FFFDF8] px-1.5 pb-[3px] pt-0.5 font-hand text-base font-bold leading-none"
                style={{ left: `calc(${left} + ${off.dx})`, top: `calc(${top} + ${off.dy})`, borderRadius: "9px 11px 8px 10px" }}
              >
                {m.shortName}
              </span>
            );
            return (
              <span key={m.id}>
                <span
                  aria-hidden="true"
                  className="absolute -ml-[6px] -mt-[6px] box-border h-[11px] w-[11px] rounded-full border-2 border-ink"
                  style={{ left, top, background: live ? "#2A3F8F" : "#FFFDF8" }}
                />
                {live ? (
                  <Link href={`/${m.id}/`} aria-label={`Open the ${m.shortName}`}>
                    {label}
                  </Link>
                ) : (
                  <span aria-hidden="true">{label}</span>
                )}
              </span>
            );
          })}
        </div>
        <figcaption className="mt-1.5 text-[13px] text-muted">Schematic, not to scale. Tap a museum, or pick one below.</figcaption>
      </figure>

      <ul className="mt-5 grid gap-2.5">
        {museums.map((m) => {
          const live = m.status === "live";
          const chip = live ? (
            <span className="rounded-full bg-[#E3C98F] px-2.5 py-[3px] text-[13px] font-bold text-[#1f1f1f]">{statusLine(m, ready)}</span>
          ) : m.status === "next" ? (
            <span className="rounded-full bg-ultramarine px-2.5 py-[3px] text-[13px] font-bold text-[#FFFDF8]">Coming next</span>
          ) : (
            <span className="rounded-full border-[1.5px] border-dashed border-muted px-[9px] py-0.5 text-[13px] font-semibold text-muted">
              Coming soon
            </span>
          );
          const body = (
            <>
              <span className="flex flex-1 flex-col gap-1">
                <span className="font-hand text-2xl font-bold leading-[1.05]">{rowTitle(m)}</span>
                <span className="text-sm text-muted">
                  {m.city}, {m.country}
                </span>
                <span className="flex">{chip}</span>
              </span>
              <span aria-hidden="true" className="w-[118px] flex-none" dangerouslySetInnerHTML={{ __html: HOME_FOOD_SVG[m.bar] }} />
            </>
          );
          const cls = "flex min-h-[76px] items-center gap-3 border-2 border-ink bg-[#FFFDF8] px-3.5 py-3 text-ink";
          const shape = { borderRadius: "14px 18px 13px 16px" };
          return (
            <li key={m.id}>
              {live ? (
                <Link href={`/${m.id}/`} className={cls} style={shape}>
                  {body}
                </Link>
              ) : (
                <div className={`${cls} opacity-90`} style={shape}>
                  {body}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </main>
  );
}
