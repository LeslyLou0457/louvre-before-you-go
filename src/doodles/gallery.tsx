// The painted corridor of the gallery walk (PRODUCT.md "Gallery walk"), in the
// gouache mode of the artist heads (design/STYLE_GUIDE.md): no outlines, flat,
// slightly irregular painted shapes and the shared gouache texture. One SVG per
// room: ceiling with skylights, cornice, wall, dado, parquet, a doorway, a bench,
// and the empty frames and plinths the photos sit in. Pure decoration: it says
// nothing about the real rooms. The artwork photos are never drawn here; the
// gallery component lays them on top as plain images.
//
// Shapes wobble by a seeded generator, so server and client draw the same.


/**
 * The shared gouache texture (./gouache) with the same painted edges but half
 * the grain: on a wall this large the full grain competes with the photos.
 */
function SceneFilter({ id }: { id: string }) {
  return (
    <filter id={id} x="-2%" y="-2%" width="104%" height="104%" colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves={2} seed={852} result="w" />
      <feDisplacementMap in="SourceGraphic" in2="w" scale={5} xChannelSelector="R" yChannelSelector="G" result="d" />
      <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves={3} seed={859} result="n" />
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0 0.05 0 0 0 -0.45 0.2" result="na" />
      <feComposite in="na" in2="d" operator="in" result="grain" />
      <feMerge>
        <feMergeNode in="d" />
        <feMergeNode in="grain" />
      </feMerge>
    </filter>
  );
}

/** Scene geometry, in CSS pixels (the SVG's viewBox matches its box, so nothing scales). */
export const SCENE = {
  height: 400,
  door: 104,
  bay: 232,
  end: 48,
  ceiling: 22,
  cornice: 36,
  dado: 290,
  wainscot: 300,
  floor: 336,
  /** Photo boxes: a painting's frame centre, and the plinth's top. */
  frameCentreY: 160,
  frameMaxW: 172,
  frameMaxH: 176,
  frameBorder: 12,
  plinthTop: 218,
  plinthCapW: 150,
  plinthBodyW: 124,
  plinthBottom: 360,
  objectMaxW: 142,
  objectMaxH: 132,
  /** Placeholder sizes when a work has no photo yet. */
  ghostFrame: { w: 128, h: 156 },
  ghostObject: { w: 112, h: 112 },
  /** The white mat around every photo. */
  mat: 4,
};

/** Four wall tones in the style-guide palette, picked per room; decoration only. */
const WALLS = [
  { wall: "#e8d9bf", wain: "#d2bd98", cornice: "#d8c6a5" },
  { wall: "#d9dfcb", wain: "#b8c2a4", cornice: "#c7cfb4" },
  { wall: "#ecd3c3", wain: "#d6ad97", cornice: "#dfbea9" },
  { wall: "#d8dde3", wain: "#b3bccb", cornice: "#c4cbd5" },
];
const OFF_WALL = { wall: "#e6e1d8", wain: "#cfc7b9", cornice: "#d9d2c6" };

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A hand-painted rectangle: each edge wobbles a little, corners never quite square. */
function blob(x: number, y: number, w: number, h: number, r: () => number, amp = 1.6): string {
  const j = () => (r() - 0.5) * 2 * amp;
  const pts: [number, number][] = [];
  const step = (len: number) => Math.max(2, Math.round(len / 40));
  const nx = step(w), ny = step(h);
  for (let i = 0; i < nx; i++) pts.push([x + (w * i) / nx + j(), y + j()]);
  for (let i = 0; i < ny; i++) pts.push([x + w + j(), y + (h * i) / ny + j()]);
  for (let i = nx; i > 0; i--) pts.push([x + (w * i) / nx + j(), y + h + j()]);
  for (let i = ny; i > 0; i--) pts.push([x + j(), y + (h * i) / ny + j()]);
  return `M${pts.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join("L")}Z`;
}

export type SceneItem =
  | { kind: "frame"; cx: number; w: number; h: number; ghost: boolean }
  | { kind: "plinth"; cx: number; w: number; h: number; ghost: boolean };

type RoomProps = {
  /** Unique per page: used for the filter id and the wobble seed. */
  index: number;
  width: number;
  offView: boolean;
  items: SceneItem[];
  /** Bench positions (centre x), between bays. */
  benches: number[];
};

/** One room of the corridor. Decorative: the room's name and works are real HTML on top. */
export function GalleryRoomScene({ index, width, offView, items, benches }: RoomProps) {
  const S = SCENE;
  const c = offView ? OFF_WALL : WALLS[index % WALLS.length];
  const r = rng(9137 + index * 101);
  const fid = `gw-${index}`;

  // Parquet: slanted planks in two tones across the floor band.
  const planks: string[] = [];
  for (let x = -20, i = 0; x < width + 20; x += 26, i++) {
    const top = S.floor + 2;
    const bottom = S.height;
    planks.push(
      `M${(x + (r() - 0.5) * 2).toFixed(1)} ${top}L${(x + 24).toFixed(1)} ${top}L${(x + 10).toFixed(1)} ${bottom}L${(x - 14).toFixed(1)} ${bottom}Z`,
    );
  }

  // Skylights in the ceiling band, one every ~180 px.
  const lights: number[] = [];
  for (let x = 60; x < width - 40; x += 180) lights.push(x);

  const doorW = 62;
  const doorX = (S.door - doorW) / 2;
  const doorTop = 124;

  return (
    <svg aria-hidden="true" focusable="false" width={width} height={S.height} viewBox={`0 0 ${width} ${S.height}`} className="absolute inset-0 block">
      <defs>
        <SceneFilter id={fid} />
      </defs>
      <g filter={`url(#${fid})`}>
        {/* Wall, cornice, ceiling. */}
        <path d={blob(-6, -6, width + 12, S.floor + 12, r, 1)} fill={c.wall} />
        <path d={blob(-6, -6, width + 12, S.ceiling + 6, r, 1.2)} fill="#f4ecdc" />
        <path d={blob(-6, S.ceiling, width + 12, S.cornice - S.ceiling, r, 1.4)} fill={c.cornice} />
        {lights.map((x, i) => (
          <path key={i} d={blob(x, 4, 96, 12, r, 1.2)} fill="#fbf6ea" />
        ))}
        {/* Dado rail and wainscot. */}
        <path d={blob(-6, S.dado, width + 12, S.wainscot - S.dado, r, 1)} fill={c.cornice} />
        <path d={blob(-6, S.wainscot, width + 12, S.floor - S.wainscot + 4, r, 1.2)} fill={c.wain} />
        {/* Parquet. */}
        <path d={blob(-6, S.floor, width + 12, S.height - S.floor + 6, r, 1)} fill="#c99d6a" />
        {planks.map((d, i) => (i % 2 ? <path key={i} d={d} fill="#b88a58" /> : null))}
        {/* The doorway into this room. */}
        <path
          d={`M${doorX} ${S.floor + 2}L${doorX} ${doorTop + 24}Q${doorX + 1} ${doorTop - 6} ${doorX + doorW / 2} ${doorTop - 8}Q${doorX + doorW - 1} ${doorTop - 6} ${doorX + doorW} ${doorTop + 24}L${doorX + doorW} ${S.floor + 2}Z`}
          fill={c.cornice}
        />
        <path
          d={`M${doorX + 8} ${S.floor + 2}L${doorX + 8} ${doorTop + 28}Q${doorX + 9} ${doorTop + 4} ${doorX + doorW / 2} ${doorTop + 2}Q${doorX + doorW - 9} ${doorTop + 4} ${doorX + doorW - 8} ${doorTop + 28}L${doorX + doorW - 8} ${S.floor + 2}Z`}
          fill="#9c876b"
        />
        {/* Frames and plinths. */}
        {items.map((it, i) => {
          if (it.kind === "frame") {
            const b = S.frameBorder;
            const x = it.cx - it.w / 2 - b, y = S.frameCentreY - it.h / 2 - b;
            return (
              <g key={i} opacity={it.ghost ? 0.5 : 1}>
                <path d={blob(x, y, it.w + 2 * b, it.h + 2 * b, r, 1.2)} fill="#d4a94f" />
                <path d={blob(x + b - 4, y + b - 4, it.w + 8, it.h + 8, r, 0.8)} fill="#a9782f" />
                {it.ghost && <path d={blob(x + b, y + b, it.w, it.h, r, 0.6)} fill={c.wall} />}
              </g>
            );
          }
          const capX = it.cx - S.plinthCapW / 2, bodyX = it.cx - S.plinthBodyW / 2;
          return (
            <g key={i}>
              <path d={blob(bodyX + 6, S.plinthBottom - 4, S.plinthBodyW + 14, 14, r, 1.4)} fill="#a97f52" />
              <path d={blob(bodyX, S.plinthTop + 10, S.plinthBodyW, S.plinthBottom - S.plinthTop - 10, r, 1.2)} fill="#efe8da" />
              <path d={blob(bodyX + S.plinthBodyW - 18, S.plinthTop + 12, 16, S.plinthBottom - S.plinthTop - 14, r, 1)} fill="#dfd5c3" />
              <path d={blob(capX, S.plinthTop, S.plinthCapW, 14, r, 1.2)} fill="#e0d6c4" />
              {it.ghost && <path d={blob(it.cx - it.w / 2, S.plinthTop - it.h, it.w, it.h, r, 1.2)} fill={c.cornice} opacity={0.55} />}
            </g>
          );
        })}
        {/* Benches on the parquet, between bays. */}
        {benches.map((x, i) => (
          <g key={`b${i}`}>
            <path d={blob(x - 40, S.floor + 16, 80, 10, r, 1)} fill="#7f9a6a" />
            <path d={blob(x - 36, S.floor + 25, 6, 20, r, 0.6)} fill="#6b4a33" />
            <path d={blob(x + 30, S.floor + 25, 6, 20, r, 0.6)} fill="#6b4a33" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Geometry of the cover's gallery hall: a row of doorways, one per chapter. */
export const HALL = {
  height: 280,
  lead: 20,
  bay: 176,
  end: 28,
  ceiling: 16,
  cornice: 30,
  dado: 214,
  wainscot: 222,
  floor: 240,
  doorW: 112,
  doorTop: 104,
  /** The opening inside the door frame, where the chapter's first room shows. */
  inset: 9,
  /** The glimpsed photo's box on the far wall, and its centre. */
  glimpseMaxW: 66,
  glimpseMaxH: 76,
  glimpseCentreY: 160,
  glimpseBorder: 5,
};

export type HallDoor = { cx: number; tone: number; glimpse: { w: number; h: number } | null };

/**
 * The hall the doorways open off: the corridor's own wall, cornice, skylights
 * and parquet, and in each doorway a glimpse of that chapter's first room in
 * its own wall tone, with an empty frame where the real photo sits on top.
 * Decorative: the chapter names and photos are HTML laid over it.
 */
export function GalleryHallScene({ width, doors }: { width: number; doors: HallDoor[] }) {
  const H = HALL;
  const r = rng(4021);
  const fid = "gw-hall";
  const planks: string[] = [];
  for (let x = -20; x < width + 20; x += 26) {
    planks.push(`M${(x + (r() - 0.5) * 2).toFixed(1)} ${H.floor + 2}L${x + 24} ${H.floor + 2}L${x + 10} ${H.height}L${x - 14} ${H.height}Z`);
  }
  const lights: number[] = [];
  for (let x = 40; x < width - 40; x += 176) lights.push(x);
  const arch = (x: number, w: number, top: number) =>
    `M${x} ${H.floor + 2}L${x} ${top + 30}Q${x + 1} ${top - 4} ${x + w / 2} ${top - 6}Q${x + w - 1} ${top - 4} ${x + w} ${top + 30}L${x + w} ${H.floor + 2}Z`;

  return (
    <svg aria-hidden="true" focusable="false" width={width} height={H.height} viewBox={`0 0 ${width} ${H.height}`} className="absolute inset-0 block">
      <defs>
        <SceneFilter id={fid} />
        {doors.map((d, i) => (
          <clipPath key={i} id={`${fid}-c${i}`}>
            <path d={arch(d.cx - H.doorW / 2 + H.inset, H.doorW - 2 * H.inset, H.doorTop + H.inset)} />
          </clipPath>
        ))}
      </defs>
      <g filter={`url(#${fid})`}>
        <path d={blob(-6, -6, width + 12, H.floor + 12, r, 1)} fill={OFF_WALL.wall} />
        <path d={blob(-6, -6, width + 12, H.ceiling + 6, r, 1.2)} fill="#f4ecdc" />
        <path d={blob(-6, H.ceiling, width + 12, H.cornice - H.ceiling, r, 1.4)} fill={OFF_WALL.cornice} />
        {lights.map((x, i) => (
          <path key={i} d={blob(x, 3, 96, 10, r, 1.2)} fill="#fbf6ea" />
        ))}
        <path d={blob(-6, H.dado, width + 12, H.wainscot - H.dado, r, 1)} fill={OFF_WALL.cornice} />
        <path d={blob(-6, H.wainscot, width + 12, H.floor - H.wainscot + 4, r, 1.2)} fill={OFF_WALL.wain} />
        <path d={blob(-6, H.floor, width + 12, H.height - H.floor + 6, r, 1)} fill="#c99d6a" />
        {planks.map((d, i) => (i % 2 ? <path key={i} d={d} fill="#b88a58" /> : null))}
        {doors.map((d, i) => {
          const c = WALLS[d.tone % WALLS.length];
          const x = d.cx - H.doorW / 2;
          const g = d.glimpse;
          const b = H.glimpseBorder;
          return (
            <g key={i}>
              {/* The door frame, then the room beyond, seen through it. */}
              <path d={arch(x, H.doorW, H.doorTop)} fill="#9c876b" />
              <g clipPath={`url(#${fid}-c${i})`}>
                <rect x={x} y={H.doorTop - 10} width={H.doorW} height={H.floor - H.doorTop + 14} fill={c.wall} />
                <rect x={x} y={H.floor - 30} width={H.doorW} height={10} fill={c.cornice} />
                <rect x={x} y={H.floor - 20} width={H.doorW} height={24} fill="#b88a58" />
              </g>
              {g ? (
                <path d={blob(d.cx - g.w / 2 - b, H.glimpseCentreY - g.h / 2 - b, g.w + 2 * b, g.h + 2 * b, r, 0.8)} fill="#d4a94f" />
              ) : (
                <path d={blob(d.cx - 20, H.glimpseCentreY - 24, 40, 48, r, 0.8)} fill="#d4a94f" opacity={0.5} />
              )}
            </g>
          );
        })}
      </g>
    </svg>
  );
}
