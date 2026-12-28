// The Louvre map's draw-in (./map.ts), for the other museums' buildings: on the
// first visit of a session, every black ink line of a building traces itself,
// the heavy outlines first and the thin ones a moment later, and the colour
// fills in behind the lines once they are mostly drawn. The building's own
// markup is left as it is; the tracing lines are stroke-only copies laid over
// it that fade away once the building's own lines are in, so a drawn map looks
// just as it did. `.m-trace` is styled in src/app/map.css (`.drawn` and
// reduced motion hide the copies).

const INK = "#1F1F1F";

const attr = (tag: string, name: string) => new RegExp(`\\s${name}="([^"]*)"`).exec(tag)?.[1];

/** A building's inner drawing, wrapped so that it draws itself in from `dl` ms. */
export function inkIn(inner: string, dl: number): string {
  let lines = "";
  for (const [tag] of inner.matchAll(/<path\b[^>]*>/g)) {
    const d = attr(tag, "d");
    if (!d || attr(tag, "stroke") !== INK || attr(tag, "stroke-dasharray") || attr(tag, "class")) continue;
    const w = Number(attr(tag, "stroke-width") ?? "1");
    const heavy = w >= 1;
    lines += `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" class="m-trace" pathLength="1" style="--d:${heavy ? 620 : 520}ms;--dl:${dl + (heavy ? 0 : 160)}ms;--off:${dl + 700}ms"/>`;
  }
  return `<g class="m-fadein" style="--d:320ms;--dl:${dl + 380}ms">${inner}</g>${lines}`;
}
