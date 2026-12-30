// PLACEHOLDER DOODLES.
//
// Every doodle in the app lives in this folder, one small component each, so
// a hand-drawn SVG can replace them one at a time without touching the pages.
// These are simple shapes typed by hand as stand-ins (PRODUCT.md: doodles are
// drawn by a person, never AI-generated). One black ink line, one stroke
// weight, a little crayon colour.
//
// To swap one: keep the component name and props, replace the <svg> inside.
//
// Motion (PRODUCT.md "Motion"): lines that "draw themselves" (underline,
// route, ring, wavy mark) are open stroked paths with pathLength="1" and the
// `m-draw` class from src/app/motion.css. A hand-drawn replacement keeps them
// as open stroked paths; a filled shape still works, it just fades instead.
// The padlock's shackle is its own path (data-part="shackle") so it can swing open.

import type { CSSProperties } from "react";

type DoodleProps = { className?: string; title?: string; style?: CSSProperties };

const ink = "var(--color-ink)";
const stroke = {
  fill: "none",
  stroke: ink,
  strokeWidth: 2.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Svg({
  className,
  style,
  title,
  viewBox,
  children,
}: DoodleProps & { viewBox: string; children: React.ReactNode }) {
  return (
    <svg
      viewBox={viewBox}
      className={className}
      style={style}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {children}
    </svg>
  );
}

/** Close / exit cross. */
export function CloseDoodle(p: DoodleProps) {
  return (
    <Svg viewBox="0 0 24 24" {...p}>
      <path d="M5 5.5 Q12 12 18.5 19 M18.8 5 Q12 11.5 5.2 18.6" {...stroke} />
    </Svg>
  );
}

/** Back arrow. */
export function BackDoodle(p: DoodleProps) {
  return (
    <Svg viewBox="0 0 24 24" {...p}>
      <path d="M20 12.5 Q12 11.6 4.5 12 M10 6 Q7 9 4.5 12 Q7.2 15 10.2 18" {...stroke} />
    </Svg>
  );
}

/** Tick for a finished level. */
export function CheckDoodle(p: DoodleProps) {
  return (
    <Svg viewBox="0 0 24 24" {...p}>
      <path d="M4.5 12.8 Q7.5 15.5 9.6 18.2 Q14 10 19.6 5.4" {...stroke} stroke="currentColor" />
    </Svg>
  );
}

/** Small padlock for a locked level. `opening`: the shackle swings open once. */
export function LockDoodle(p: DoodleProps & { opening?: boolean }) {
  const { opening, ...rest } = p;
  return (
    <Svg viewBox="0 0 24 24" {...rest}>
      <path
        data-part="shackle"
        className={opening ? "m-unlock-shackle" : undefined}
        d="M8 11 V8.2 Q8 4.6 12 4.5 Q16 4.6 16.1 8.3 V11"
        {...stroke}
        stroke="currentColor"
      />
      <path d="M6 11.2 Q12 10.6 18.2 11 Q18.6 15.5 18 19.6 Q12 20.2 5.8 19.5 Q5.5 15 6 11.2 Z" {...stroke} stroke="currentColor" />
    </Svg>
  );
}

/** Star sticker with a crayon fill. */
export function StarDoodle(p: DoodleProps) {
  return (
    <Svg viewBox="0 0 48 48" {...p}>
      <path
        d="M24 5 L29.5 17.5 L43 18.6 L32.6 27.5 L35.8 41 L24 33.8 L12.4 41.2 L15.5 27.6 L5 18.4 L18.6 17.4 Z"
        fill="var(--color-crayon)"
        stroke={ink}
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/**
 * The cover's sticker: the Louvre, our own flat drawing (hand-typed, not
 * traced from any image). The glass pyramid in front of a simple palace
 * front (cream walls, blue-grey roofs, the domed centre pavilion and two end
 * pavilions), a loose pale-blue swash of sky behind, and one ink line for
 * the ground, like the other doodles. Under it, "LOUVRE" on the ground band
 * and "PARIS" below, in the handwriting font used for everything spoken.
 */
export function LouvreDoodle(p: DoodleProps) {
  const wall = "#efdcbb";
  const roof = "#8297c2";
  const win = "#4f5566";
  return (
    <Svg viewBox="0 0 64 60" {...p}>
      {/* sky swash */}
      <path d="M5 17 C10 9.5 24 6.5 38 7.2 C48 7.6 58 9.6 59.4 14.4 C57 15.8 52 14.6 47 15.6 C40 17 33 15.4 26 16.6 C18 18 10 20.6 5 17 Z" fill="#c4dcf2" />
      <path d="M12 11.6 C20 9.6 30 9 37 9.6 M41 11 C47 10.8 53 11.6 56.6 13" fill="none" stroke="#fffdf8" strokeWidth="1.2" strokeLinecap="round" />
      {/* end pavilions */}
      <path d="M5.4 19 L7.6 12.8 L13.4 12.8 L15.6 19 Z M48.4 19 L50.6 12.8 L56.4 12.8 L58.6 19 Z" fill={roof} />
      <rect x="6" y="19" width="9" height="19.4" fill={wall} />
      <rect x="49" y="19" width="9" height="19.4" fill={wall} />
      {/* main wing and roof */}
      <path d="M14 23.4 L15.6 19.6 L48.4 19.6 L50 23.4 Z" fill={roof} />
      <rect x="15" y="23.4" width="34" height="15" fill={wall} />
      {/* domed centre pavilion */}
      <rect x="27" y="15.6" width="10" height="8" fill={wall} />
      <path d="M27.6 15.8 Q32 9.4 36.4 15.8 Z" fill={roof} />
      <rect x="31.2" y="9.6" width="1.6" height="1.6" fill={win} />
      {/* windows */}
      <g fill={win}>
        {[8, 11.4, 51, 54.4].map((x) => (
          <g key={x}>
            <rect x={x} y="22" width="1.6" height="2.8" rx="0.8" />
            <rect x={x} y="27.4" width="1.6" height="2.8" rx="0.8" />
            <rect x={x} y="32.8" width="1.6" height="2.8" rx="0.8" />
          </g>
        ))}
        {[17, 20, 23, 39.4, 42.4, 45.4].map((x) => (
          <g key={x}>
            <rect x={x} y="26" width="1.6" height="2.8" rx="0.8" />
            <rect x={x} y="31.4" width="1.6" height="2.8" rx="0.8" />
          </g>
        ))}
      </g>
      {/* the glass pyramid */}
      <path d="M17.6 38.6 L32 18.6 L46.4 38.6 Z" fill="#9db4da" />
      <path d="M27.4 25 L36.6 25 M22.8 31.6 L41.2 31.6 M24.8 38.6 L36.6 25 M39.2 38.6 L27.4 25 M32 38.6 L41.2 31.6 M32 38.6 L22.8 31.6" fill="none" stroke="#e8f0fa" strokeWidth="0.75" strokeLinecap="round" />
      <path d="M28.8 38.6 L32 35.2 L35.2 38.6 Z" fill="#3c4357" />
      {/* the ground band with the name, one ink line on top */}
      <path d="M3 39 L61 39 L60.6 48.6 Q32 49.4 3.4 48.6 Z" fill="#b9ab95" />
      <path d="M2.5 39 Q20 38.2 32 38.8 T61.5 38.6" {...stroke} strokeWidth={2.2} />
      <text x="32" y="46.6" textAnchor="middle" fontSize="9" fontWeight="700" letterSpacing="0.8" fill="#fffdf8" style={{ fontFamily: "var(--font-hand)" }}>
        LOUVRE
      </text>
      <text x="32" y="57.6" textAnchor="middle" fontSize="8" fontWeight="700" letterSpacing="1.6" fill="var(--color-ultramarine)" style={{ fontFamily: "var(--font-hand)" }}>
        PARIS
      </text>
    </Svg>
  );
}

/**
 * The NGA's West Building for its cover: John Russell Pope's long, low front
 * of pink Tennessee marble (nga.gov "Our history"; en.wikipedia), a pillared
 * portico under a pediment in the middle and the low dome behind it, with a
 * line of trees on the Mall. Colours beyond the pink are decoration only.
 */
export function NgaDoodle(p: DoodleProps) {
  const wall = "#f0d6c8";
  const shade = "#dcb8a6";
  const dome = "#a9b9b0";
  const tree = "#8fae7a";
  return (
    <Svg viewBox="0 0 64 60" {...p}>
      {/* sky swash */}
      <path d="M4 18 C9 10 23 7 37 7.6 C48 8 58 10.4 59.8 15.2 C57 16.6 51 15.2 46 16.2 C39 17.6 32 16 25 17.2 C17 18.6 9 21.2 4 18 Z" fill="#c4dcf2" />
      <path d="M11 12.4 C19 10.4 29 9.8 36 10.4 M40 11.8 C46 11.6 52 12.4 55.6 13.8" fill="none" stroke="#fffdf8" strokeWidth="1.2" strokeLinecap="round" />
      {/* the low dome behind the portico, with its little lantern */}
      <rect x="23.6" y="15.4" width="16.8" height="6.6" fill={shade} />
      <path d="M23 15.8 Q32 4.6 41 15.8 Z" fill={dome} />
      <rect x="30.6" y="7.6" width="2.8" height="3" fill={dome} />
      <path d="M25.6 12.4 Q32 8.4 38.4 12.4" fill="none" stroke="#fffdf8" strokeWidth="0.8" opacity=".75" />
      {/* the long, low wings of pink marble */}
      <rect x="4" y="24.6" width="56" height="13.8" fill={wall} />
      <path d="M3.4 24.8 L60.6 24.8 L60 22.8 L4 22.8 Z" fill={shade} />
      {/* blind niches along the wings (no windows on the gallery floors) */}
      <g fill={shade}>
        {[7, 11.4, 15.8, 44.6, 49, 53.4].map((x) => (
          <rect key={x} x={x} y="27.6" width="2.6" height="6.6" rx="1.3" />
        ))}
      </g>
      {/* the portico: pediment, columns, steps */}
      <path d="M20.6 22.4 L32 15.6 L43.4 22.4 Z" fill={wall} />
      <path d="M23.4 21.4 L32 16.8 L40.6 21.4 Z" fill={shade} />
      <rect x="20.6" y="22.4" width="22.8" height="2.4" fill={wall} />
      <g fill="#fbeee6">
        {[22, 25.4, 28.8, 32.2, 35.6, 39].map((x) => (
          <rect key={x} x={x} y="24.8" width="2" height="11.2" />
        ))}
      </g>
      <rect x="21" y="25" width="22" height="11" fill={shade} opacity=".45" />
      <path d="M19.6 36 L44.4 36 L46 38.6 L18 38.6 Z" fill="#e7c8b8" />
      {/* trees on the Mall */}
      <g fill={tree}>
        <circle cx="5.6" cy="34.6" r="3.4" />
        <circle cx="9.6" cy="35.6" r="2.8" />
        <circle cx="58.4" cy="34.6" r="3.4" />
        <circle cx="54.4" cy="35.6" r="2.8" />
      </g>
      {/* the ground band with the name, one ink line on top */}
      <path d="M3 39 L61 39 L60.6 48.6 Q32 49.4 3.4 48.6 Z" fill="#b9ab95" />
      <path d="M2.5 39 Q20 38.2 32 38.8 T61.5 38.6" {...stroke} strokeWidth={2.2} />
      <text x="32" y="46.6" textAnchor="middle" fontSize="9" fontWeight="700" letterSpacing="0.8" fill="#fffdf8" style={{ fontFamily: "var(--font-hand)" }}>
        NGA
      </text>
      <text x="32" y="57.6" textAnchor="middle" fontSize="6.4" fontWeight="700" letterSpacing="1" fill="var(--color-ultramarine)" style={{ fontFamily: "var(--font-hand)" }}>
        WASHINGTON
      </text>
    </Svg>
  );
}

/**
 * The Uffizi from the Arno: the short river front with its great central
 * arch, the two long wings running back towards the Piazza della Signoria,
 * and Palazzo Vecchio's tower behind. Plaster and grey pietra serena.
 */
export function UffiziDoodle(p: DoodleProps) {
  const wall = "#efe4cf";
  const stone = "#a39c8c";
  const tower = "#d9b77e";
  const roof = "#d99a80";
  return (
    <Svg viewBox="0 0 64 60" {...p}>
      {/* sky swash */}
      <path d="M4 18 C9 10 23 7 37 7.6 C48 8 58 10.4 59.8 15.2 C57 16.6 51 15.2 46 16.2 C39 17.6 32 16 25 17.2 C17 18.6 9 21.2 4 18 Z" fill="#c4dcf2" />
      <path d="M11 12.4 C19 10.4 29 9.8 36 10.4 M40 11.8 C46 11.6 52 12.4 55.6 13.8" fill="none" stroke="#fffdf8" strokeWidth="1.2" strokeLinecap="round" />
      {/* Palazzo Vecchio's tower, far behind */}
      <rect x="42" y="6.4" width="4.6" height="14" fill={tower} />
      <rect x="41" y="4.6" width="6.6" height="2.6" fill={tower} />
      <path d="M42.6 4.6 L44.3 1.6 L46 4.6 Z" fill={roof} />
      {/* the two long wings, going back */}
      <path d="M4 20.6 L18 17.6 L18 38.4 L4 38.4 Z" fill={wall} />
      <path d="M60 20.6 L46 17.6 L46 38.4 L60 38.4 Z" fill={wall} />
      <path d="M3.4 20.8 L18.2 17.4 L18.2 16 L3.4 19.2 Z M60.6 20.8 L45.8 17.4 L45.8 16 L60.6 19.2 Z" fill={roof} />
      <g fill={stone}>
        {[6.6, 10.4, 14.2].map((x) => (
          <rect key={`l${x}`} x={x} y={24.4 - (x - 4) * 0.12} width="2" height="4" />
        ))}
        {[55.4, 51.6, 47.8].map((x) => (
          <rect key={`r${x}`} x={x} y={24.4 - (60 - x) * 0.12} width="2" height="4" />
        ))}
      </g>
      {/* the loggia on the ground floor of each wing */}
      <path d="M4 32 L18 31 L18 38.4 L4 38.4 Z M60 32 L46 31 L46 38.4 L60 38.4 Z" fill="#ddd2bc" />
      <g fill={stone}>
        {[4.6, 9, 13.4, 17.4, 46, 50.6, 55, 59.2].map((x) => (
          <rect key={x} x={x} y="31.2" width="1.2" height="7.2" />
        ))}
      </g>
      {/* the short river front, with its great arch and the window over it */}
      <rect x="18" y="17" width="28" height="21.4" fill={wall} />
      <path d="M17.4 17.2 L46.6 17.2 L46.6 15.4 L17.4 15.4 Z" fill={roof} />
      <path d="M26.6 38.4 L26.6 27.4 Q32 21.4 37.4 27.4 L37.4 38.4 Z" fill="#9db7c4" />
      <path d="M26.6 38.4 L26.6 27.4 Q32 21.4 37.4 27.4 L37.4 38.4" fill="none" stroke={stone} strokeWidth="1.4" />
      <g fill={stone}>
        <rect x="20.4" y="28.4" width="4" height="10" />
        <rect x="39.6" y="28.4" width="4" height="10" />
        <rect x="29.2" y="18.8" width="5.6" height="3.8" />
      </g>
      {/* the ground band with the name, one ink line on top */}
      <path d="M3 39 L61 39 L60.6 48.6 Q32 49.4 3.4 48.6 Z" fill="#b5d0d5" />
      <path d="M2.5 39 Q20 38.2 32 38.8 T61.5 38.6" {...stroke} strokeWidth={2.2} />
      <text x="32" y="46.6" textAnchor="middle" fontSize="9" fontWeight="700" letterSpacing="0.8" fill="#fffdf8" style={{ fontFamily: "var(--font-hand)" }}>
        UFFIZI
      </text>
      <text x="32" y="57.6" textAnchor="middle" fontSize="6.4" fontWeight="700" letterSpacing="1" fill="var(--color-ultramarine)" style={{ fontFamily: "var(--font-hand)" }}>
        FLORENCE
      </text>
    </Svg>
  );
}

/** The Palace Museum's cover drawing: the Meridian Gate from the south, its wings reaching forward, on its red base. */
export function PalaceDoodle(p: DoodleProps) {
  const red = "#b83a2b";
  const redD = "#8e2a20";
  const yellow = "#e3a92f";
  const yellowD = "#b9821c";
  return (
    <Svg viewBox="0 0 64 60" {...p}>
      {/* sky swash */}
      <path d="M4 18 C9 10 23 7 37 7.6 C48 8 58 10.4 59.8 15.2 C57 16.6 51 15.2 46 16.2 C39 17.6 32 16 25 17.2 C17 18.6 9 21.2 4 18 Z" fill="#c4dcf2" />
      <path d="M11 12.4 C19 10.4 29 9.8 36 10.4 M40 11.8 C46 11.6 52 12.4 55.6 13.8" fill="none" stroke="#fffdf8" strokeWidth="1.2" strokeLinecap="round" />
      {/* the wings reaching forward, a pavilion at each end */}
      <path d="M14 27 L4 30 L4 38.4 L14 38.4 Z M50 27 L60 30 L60 38.4 L50 38.4 Z" fill={redD} />
      <path d="M2.6 26 Q4.6 25 6.6 23 L9 23 Q11 25 12.8 26 Z M51.2 26 Q53 25 55 23 L57.4 23 Q59.4 25 61.4 26 Z" fill={yellow} />
      <rect x="3.6" y="26" width="8.6" height="4" fill={red} />
      <rect x="51.8" y="26" width="8.6" height="4" fill={red} />
      {/* the red base with three arched gateways */}
      <rect x="14" y="25" width="36" height="13.4" fill={red} />
      <path d="M29.6 38.4 L29.6 33 Q32 30.4 34.4 33 L34.4 38.4 Z M22.4 38.4 L22.4 34.4 Q24 32.6 25.6 34.4 L25.6 38.4 Z M38.4 38.4 L38.4 34.4 Q40 32.6 41.6 34.4 L41.6 38.4 Z" fill="#3a2a22" />
      {/* the gate tower: red columns, a painted beam, two yellow roofs */}
      <rect x="20" y="17.4" width="24" height="7.6" fill={red} />
      <rect x="20" y="17.4" width="24" height="1.6" fill="#2f6e8e" />
      <g fill={redD}>
        {[22, 26, 30, 34, 38, 42].map((x) => (
          <rect key={x} x={x - 0.4} y="19" width="0.8" height="6" />
        ))}
      </g>
      <path d="M15.6 18 Q18 17 20 14.6 L44 14.6 Q46 17 48.4 18 Q32 16.8 15.6 18 Z" fill={yellow} />
      <path d="M18.6 13.4 Q21 12.4 23 10 L41 10 Q43 12.4 45.4 13.4 Q32 12.4 18.6 13.4 Z" fill={yellow} />
      <rect x="22" y="13.2" width="20" height="1.6" fill={red} />
      <path d="M23 10 L41 10" stroke={yellowD} strokeWidth="1.2" />
      {/* the ground band with the name, one ink line on top */}
      <path d="M3 39 L61 39 L60.6 48.6 Q32 49.4 3.4 48.6 Z" fill="#ece8de" />
      <path d="M2.5 39 Q20 38.2 32 38.8 T61.5 38.6" {...stroke} strokeWidth={2.2} />
      <text x="32" y="46.6" textAnchor="middle" fontSize="7.4" fontWeight="700" letterSpacing="0.6" fill={red} style={{ fontFamily: "var(--font-hand)" }}>
        PALACE MUSEUM
      </text>
      <text x="32" y="57.6" textAnchor="middle" fontSize="6.4" fontWeight="700" letterSpacing="1" fill="var(--color-ultramarine)" style={{ fontFamily: "var(--font-hand)" }}>
        BEIJING
      </text>
    </Svg>
  );
}

/** MoMA's cover drawing: a plain white International Style front on 53rd Street, ribbon windows, a glass lobby, a tall tower behind. */
export function MomaDoodle(p: DoodleProps) {
  const glass = "#BFD3DA";
  return (
    <Svg viewBox="0 0 64 60" {...p}>
      {/* sky swash */}
      <path d="M4 16 C9 9 23 6 37 6.6 C48 7 58 9.4 59.8 14.2 C57 15.6 51 14.2 46 15.2 C39 16.6 32 15 25 16.2 C17 17.6 9 20.2 4 16 Z" fill="#c4dcf2" />
      {/* the tower behind */}
      <path d="M38 4.6 L47 3 L49.6 38.6 L37.4 38.6 Z" fill="#D9D4CB" />
      <path d="M38.6 9 L47.4 8 M38.8 14 L47.8 13 M39 19 L48.2 18 M39.2 24 L48.6 23 M39.4 29 L48.8 28" stroke={ink} strokeWidth="0.5" opacity="0.5" />
      {/* the white front with ribbon windows */}
      <rect x="7" y="18.6" width="42" height="20" fill="#F7F6F2" />
      <rect x="7" y="17.4" width="42" height="1.6" fill={ink} />
      {[21.4, 26.6].map((y) => (
        <g key={y}>
          <rect x="9" y={y} width="38" height="3.4" fill={glass} />
          <path d={`M14 ${y}v3.4M19 ${y}v3.4M24 ${y}v3.4M29 ${y}v3.4M34 ${y}v3.4M39 ${y}v3.4M44 ${y}v3.4`} stroke={ink} strokeWidth="0.5" />
        </g>
      ))}
      {/* the dark ground floor with the glass lobby */}
      <rect x="7" y="32.4" width="42" height="6.2" fill="#2b2b2b" />
      <rect x="21" y="33.2" width="14" height="5.4" fill={glass} />
      {/* the ground band with the name, one ink line on top */}
      <path d="M3 39 L61 39 L60.6 48.6 Q32 49.4 3.4 48.6 Z" fill="#ece8de" />
      <path d="M2.5 39 Q20 38.2 32 38.8 T61.5 38.6" {...stroke} strokeWidth={2.2} />
      <text x="32" y="46.6" textAnchor="middle" fontSize="7.4" fontWeight="700" letterSpacing="0.6" fill={ink} style={{ fontFamily: "var(--font-hand)" }}>
        53RD STREET
      </text>
      <text x="32" y="57.6" textAnchor="middle" fontSize="6.4" fontWeight="700" letterSpacing="1" fill="var(--color-ultramarine)" style={{ fontFamily: "var(--font-hand)" }}>
        NEW YORK
      </text>
    </Svg>
  );
}

/** The Met's cover drawing: the Fifth Avenue front, a raised centre with three arches between paired columns, banners, the wings either side, the steps. */
export function MetDoodle(p: DoodleProps) {
  const lime = "#E4DCC8", limed = "#CFC4AA", arch = "#2b2b2b";
  return (
    <Svg viewBox="0 0 64 60" {...p}>
      {/* sky swash */}
      <path d="M4 16 C9 9 23 6 37 6.6 C48 7 58 9.4 59.8 14.2 C57 15.6 51 14.2 46 15.2 C39 16.6 32 15 25 16.2 C17 17.6 9 20.2 4 16 Z" fill="#c4dcf2" />
      {/* autumn trees of Central Park behind */}
      {[[8, 22, "#d9822b"], [14, 20, "#c9532f"], [52, 21, "#e0b03a"], [58, 23, "#c9532f"]].map(([x, y, c]) => (
        <circle key={`${x}`} cx={x as number} cy={y as number} r="4.2" fill={c as string} />
      ))}
      {/* the wings either side */}
      <rect x="4" y="25" width="16" height="13.6" fill={lime} />
      <rect x="44" y="25" width="16" height="13.6" fill={lime} />
      {[6.5, 11, 15.5, 46.5, 51, 55.5].map((x) => (
        <rect key={x} x={x} y="28" width="2.4" height="4.4" fill="#BFD3DA" />
      ))}
      {/* the raised centre: cornice, paired columns, three arches */}
      <rect x="18" y="12.4" width="28" height="26.2" fill={lime} />
      <rect x="17" y="10.8" width="30" height="2.4" fill={limed} />
      {[19, 26.5, 34, 41.5].map((x) => (
        <g key={x}>
          <rect x={x} y="14" width="1.2" height="24.6" fill="#f4efe2" />
          <rect x={x + 1.8} y="14" width="1.2" height="24.6" fill="#f4efe2" />
        </g>
      ))}
      {[24.3, 31.8, 39.3].map((x) => (
        <path key={x} d={`M${x - 2.4} 38.6 V26 Q${x} 22.4 ${x + 2.4} 26 V38.6 Z`} fill={arch} />
      ))}
      {/* banners between the columns */}
      <path d="M23.4 15 h2 v7 l-1 -1 l-1 1 Z" fill="#cf3a2c" />
      <path d="M30.9 15 h2 v7 l-1 -1 l-1 1 Z" fill="#2357a8" />
      <path d="M38.4 15 h2 v7 l-1 -1 l-1 1 Z" fill="#2f6b4a" />
      {/* the ground band with the avenue's name, one ink line on top */}
      <path d="M3 39 L61 39 L60.6 48.6 Q32 49.4 3.4 48.6 Z" fill="#ece8de" />
      <path d="M2.5 39 Q20 38.2 32 38.8 T61.5 38.6" {...stroke} strokeWidth={2.2} />
      <text x="32" y="46.6" textAnchor="middle" fontSize="7" fontWeight="700" letterSpacing="0.6" fill={ink} style={{ fontFamily: "var(--font-hand)" }}>
        FIFTH AVENUE
      </text>
      <text x="32" y="57.6" textAnchor="middle" fontSize="6.4" fontWeight="700" letterSpacing="1" fill="var(--color-ultramarine)" style={{ fontFamily: "var(--font-hand)" }}>
        NEW YORK
      </text>
    </Svg>
  );
}

/** The British Museum's cover drawing: Smirke's portico, a pediment over eight Ionic columns and the steps, plane trees either side, a red bus passing. */
export function BmDoodle(p: DoodleProps) {
  const stone = "#E4DCC8", stoned = "#CFC4AA";
  return (
    <Svg viewBox="0 0 64 60" {...p}>
      {/* sky swash */}
      <path d="M4 16 C9 9 23 6 37 6.6 C48 7 58 9.4 59.8 14.2 C57 15.6 51 14.2 46 15.2 C39 16.6 32 15 25 16.2 C17 17.6 9 20.2 4 16 Z" fill="#c9d3e3" />
      {/* plane trees either side */}
      {[[7, 24, "#6f8f3a"], [12, 22, "#86a24a"], [52, 22, "#86a24a"], [57, 24, "#6f8f3a"]].map(([x, y, c]) => (
        <circle key={`${x}`} cx={x as number} cy={y as number} r="4.4" fill={c as string} />
      ))}
      {/* the pediment and entablature */}
      <path d="M14 18.4 L32 9.6 L50 18.4 Z" fill={stone} />
      <path d="M18.5 17.4 L32 11.2 L45.5 17.4 Z" fill={stoned} />
      <rect x="14" y="18.4" width="36" height="3" fill={stone} />
      <rect x="14" y="21.2" width="36" height="1" fill={stoned} />
      {/* eight Ionic columns with their scrolls */}
      {[16, 20.5, 25, 29.5, 34, 38.5, 43, 47.5].map((x) => (
        <g key={x}>
          <rect x={x - 0.9} y="22.4" width="1.8" height="14.6" fill="#f4efe2" />
          <circle cx={x - 0.9} cy="22.8" r="0.7" fill={stoned} />
          <circle cx={x + 0.9} cy="22.8" r="0.7" fill={stoned} />
        </g>
      ))}
      <rect x="29.6" y="27.6" width="4.8" height="9.4" fill="#2b2b2b" />
      {/* the steps */}
      <path d="M12 37 H52 L54 39 H10 Z" fill={stoned} />
      {/* a red double-decker passing */}
      <rect x="44" y="30.6" width="15" height="8.4" rx="1.4" fill="#c8302a" />
      <path d="M45.4 32.2 h12 M45.4 35.6 h12" stroke="#cfe0e6" strokeWidth="1.6" strokeDasharray="2 1" />
      {/* the ground band with the district's name, one ink line on top */}
      <path d="M3 39 L61 39 L60.6 48.6 Q32 49.4 3.4 48.6 Z" fill="#ece8de" />
      <path d="M2.5 39 Q20 38.2 32 38.8 T61.5 38.6" {...stroke} strokeWidth={2.2} />
      <text x="32" y="46.6" textAnchor="middle" fontSize="7" fontWeight="700" letterSpacing="0.6" fill={ink} style={{ fontFamily: "var(--font-hand)" }}>
        BLOOMSBURY
      </text>
      <text x="32" y="57.6" textAnchor="middle" fontSize="6.4" fontWeight="700" letterSpacing="1" fill="var(--color-ultramarine)" style={{ fontFamily: "var(--font-hand)" }}>
        LONDON
      </text>
    </Svg>
  );
}

/** The Rijksmuseum's cover drawing: Cuypers' red-brick front with two spired towers, arched windows, the passage, a bike. (No street name: decoration only.) */
export function RijksDoodle(p: DoodleProps) {
  const brick = "#A4472F", slate = "#4A5563", stone = "#E4D8C0", glass = "#BFD3DA";
  return (
    <Svg viewBox="0 0 64 60" {...p}>
      {/* sky swash */}
      <path d="M4 16 C9 9 23 6 37 6.6 C48 7 58 9.4 59.8 14.2 C57 15.6 51 14.2 46 15.2 C39 16.6 32 15 25 16.2 C17 17.6 9 20.2 4 16 Z" fill="#c4dcf2" />
      {/* the two towers with slate spires */}
      {[18, 40].map((x) => (
        <g key={x}>
          <rect x={x} y="13" width="7" height="26" fill={brick} />
          <path d={`M${x - 0.6} 13.4 L${x + 3.5} 3 L${x + 7.6} 13.4 Z`} fill={slate} />
          <path d={`M${x + 3.5} 3 L${x + 3.5} 0.8`} stroke={ink} strokeWidth="0.6" />
          <circle cx={x + 3.5} cy="0.8" r="0.8" fill="#D9A93A" />
          <path d={`M${x + 2} 17 h3 v4 h-3 Z M${x + 2} 24 h3 v4 h-3 Z`} fill={glass} />
        </g>
      ))}
      {/* the front between and beside the towers */}
      <rect x="6" y="22" width="52" height="17" fill={brick} />
      <path d="M25 22 L32 15.6 L39 22 Z" fill={brick} />
      <path d="M6 22 L58 22" stroke={stone} strokeWidth="1.2" />
      {[9, 13, 47, 51].map((x) => (
        <path key={x} d={`M${x} 31 V27 Q${x + 1.5} 25 ${x + 3} 27 V31 Z`} fill={glass} />
      ))}
      {/* the passage: three arches */}
      {[26.5, 30.5, 34.5].map((x) => (
        <path key={x} d={`M${x} 39 V33.5 Q${x + 1.5} 31.4 ${x + 3} 33.5 V39 Z`} fill="#2b2b2b" />
      ))}
      <circle cx="32" cy="18.8" r="1.6" fill="#D9A93A" />
      {/* the ground band with the city's name, one ink line on top */}
      <path d="M3 39 L61 39 L60.6 48.6 Q32 49.4 3.4 48.6 Z" fill="#ece8de" />
      <path d="M2.5 39 Q20 38.2 32 38.8 T61.5 38.6" {...stroke} strokeWidth={2.2} />
      <g stroke={ink} strokeWidth="0.7" fill="none">
        <circle cx="27" cy="45" r="2.4" />
        <circle cx="35" cy="45" r="2.4" />
        <path d="M27 45 L30.4 41.8 L34.2 41.8 L35 45 M30.4 41.8 L29.8 40.4 M34.2 41.8 L34.8 40.2" />
      </g>
      <text x="32" y="57.6" textAnchor="middle" fontSize="6.4" fontWeight="700" letterSpacing="1" fill="var(--color-ultramarine)" style={{ fontFamily: "var(--font-hand)" }}>
        AMSTERDAM
      </text>
    </Svg>
  );
}

/** The Van Gogh Museum's cover drawing: the Rietveld building with its band of windows, the oval exhibition wing, the glass entrance hall, sunflowers and almond blossom (approved mockup, 29 Dec 2026; decoration only). */
export function VgmDoodle(p: DoodleProps) {
  const glass = "#BFD8E0", band = "#2D4A6A", stone = "#B9C4C8";
  const petals = (x: number, y: number, r: number) =>
    [0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={x} cy={y - r} rx={r * 0.62} ry={r * 0.8} fill="#fbf7f1" transform={`rotate(${a} ${x} ${y})`} />);
  const sun = (x: number, y: number) => (
    <g>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <ellipse key={a} cx={x} cy={y - 2.6} rx="1.1" ry="2" fill="#e89c12" transform={`rotate(${a} ${x} ${y})`} />)}
      <circle cx={x} cy={y} r="1.6" fill="#6b4320" />
    </g>
  );
  return (
    <Svg viewBox="0 0 64 60" {...p}>
      {/* swirling sky */}
      <path d="M4 15 C9 8 23 5 37 5.6 C48 6 58 8.4 59.8 13.2 C57 14.6 51 13.2 46 14.2 C39 15.6 32 14 25 15.2 C17 16.6 9 19.2 4 15 Z" fill="#9fcfcf" />
      <path d="M10 11 q3 -3 6 -1 q2 2 -1 3 M40 9 q3 -3 6 -1" stroke="#4c9696" strokeWidth="0.7" fill="none" strokeLinecap="round" />
      {/* the oval exhibition wing */}
      <path d="M38 39 L38 25 Q48 20 59 25 L59 39 Z" fill={stone} />
      <ellipse cx="48.5" cy="25" rx="10.5" ry="2.4" fill="#d3dbde" />
      {/* the Rietveld building: a flat block with a band of windows */}
      <rect x="6" y="20" width="28" height="19" fill="#ece8de" />
      <rect x="5.4" y="18.6" width="29.2" height="1.8" fill="#5b5a58" />
      <rect x="6" y="24" width="28" height="5" fill={band} />
      {[10, 14, 18, 22, 26, 30].map((x) => <path key={x} d={`M${x} 24 v5`} stroke="#ece8de" strokeWidth="0.6" />)}
      {/* the glass entrance hall between them */}
      <path d="M30 39 L31.4 31 Q36 29 40.6 31 L42 39 Z" fill={glass} />
      {/* almond blossom along the top left */}
      <path d="M2 6 Q9 10 16 8 Q20 7 24 4" stroke="#3a2a20" strokeWidth="0.8" fill="none" strokeLinecap="round" />
      {petals(6, 7.6, 1.6)}
      {petals(13, 9, 1.8)}
      {petals(20, 6.4, 1.5)}
      {/* the ground band with sunflowers and the city's name */}
      <path d="M3 39 L61 39 L60.6 48.6 Q32 49.4 3.4 48.6 Z" fill="#dfe9cf" />
      <path d="M2.5 39 Q20 38.2 32 38.8 T61.5 38.6" {...stroke} strokeWidth={2.2} />
      {sun(9, 44)}
      {sun(16, 46)}
      {sun(49, 45)}
      {sun(56, 43.6)}
      <text x="32" y="57.6" textAnchor="middle" fontSize="6.4" fontWeight="700" letterSpacing="1" fill="var(--color-ultramarine)" style={{ fontFamily: "var(--font-hand)" }}>
        AMSTERDAM
      </text>
    </Svg>
  );
}

/** Hand-drawn underline under a headline. `draw`: it draws itself once, left to right. */
export function UnderlineDoodle(p: DoodleProps & { draw?: boolean }) {
  const { draw, ...rest } = p;
  return (
    <Svg viewBox="0 0 200 12" {...rest}>
      <path
        d="M3 8 Q50 3 100 6.5 T197 5"
        {...stroke}
        stroke="var(--color-coral)"
        strokeWidth={3}
        {...(draw ? { pathLength: 1, className: "m-draw", style: { "--d": "450ms", "--dl": "250ms" } as CSSProperties } : {})}
      />
    </Svg>
  );
}

/**
 * Squiggly vertical route segment between two journey nodes. `draw`: the
 * dashed (locked) line redraws itself as solid ink, once, when the level
 * below has just been unlocked.
 */
export function RouteDoodle(p: DoodleProps & { dashed?: boolean; draw?: boolean }) {
  const { dashed, draw, ...rest } = p;
  const d = "M12 2 Q4 14 12 28 T12 54";
  return (
    <Svg viewBox="0 0 24 56" {...rest}>
      <path
        d={d}
        {...stroke}
        strokeDasharray={dashed || draw ? "2 7" : undefined}
        stroke={dashed || draw ? "var(--color-muted)" : ink}
      />
      {draw && (
        <path d={d} {...stroke} pathLength={1} className="m-draw" style={{ "--d": "450ms", "--dl": "200ms" } as CSSProperties} />
      )}
    </Svg>
  );
}

/** Little magnifier, shown on the "tap to zoom" hint. */
export function ZoomDoodle(p: DoodleProps) {
  return (
    <Svg viewBox="0 0 24 24" {...p}>
      <path d="M10.5 4.5 Q16.5 4.6 16.4 10.4 Q16.3 16.4 10.4 16.3 Q4.6 16.2 4.6 10.5 Q4.6 4.5 10.5 4.5 Z" {...stroke} stroke="currentColor" />
      <path d="M15 15.2 Q17.6 17.4 19.6 19.8" {...stroke} stroke="currentColor" />
    </Svg>
  );
}

/** Little clock on the "Coming soon" chip. */
export function ClockDoodle(p: DoodleProps) {
  return (
    <Svg viewBox="0 0 24 24" {...p}>
      <path d="M12 4 Q20 4.2 20 12 Q19.8 20 12 20 Q4 19.8 4 12 Q4.2 4 12 4 Z M12 7.5 L12 12.4 L15 14.2" {...stroke} stroke="currentColor" />
    </Svg>
  );
}

/** Play triangle on the "Play" and "Continue" chips. */
export function PlayDoodle(p: DoodleProps) {
  return (
    <Svg viewBox="0 0 24 24" {...p}>
      <path d="M8 5.5 Q8.3 12 8 18.5 Q13.5 15.5 18.5 12 Q13.4 8.4 8 5.5 Z" {...stroke} stroke="currentColor" />
    </Svg>
  );
}

/** Crossed-out eye on the "not on view" chips. */
export function EyeOffDoodle(p: DoodleProps) {
  return (
    <Svg viewBox="0 0 24 24" {...p}>
      <path d="M3 12 Q12 4 21 12 Q12 20 3 12 Z M5 19 L19 5" {...stroke} stroke="currentColor" />
    </Svg>
  );
}

/** Small arrow for "Next up". */
export function NextDoodle(p: DoodleProps) {
  return (
    <Svg viewBox="0 0 24 24" {...p}>
      <path d="M8.5 5 Q13 9 16 12 Q13 15 8.6 19" {...stroke} stroke="currentColor" />
    </Svg>
  );
}

/** Empty picture frame on the "Photo comes with the level" placeholder tile. Never a drawing of an artwork. */
export function PictureDoodle(p: DoodleProps) {
  return (
    <Svg viewBox="0 0 24 24" {...p}>
      <path
        d="M4 5.5 Q12 5 20 5.6 Q20.4 12 19.8 18.6 Q12 19 4.2 18.5 Q3.7 12 4 5.5 Z M7.5 15.5 L10.5 11.5 L13 14 L15 12 L17 15.5"
        {...stroke}
        strokeWidth={1.8}
        stroke="currentColor"
      />
    </Svg>
  );
}

/** Open book, the "Cover" tab. */
export function CoverDoodle(p: DoodleProps) {
  return (
    <Svg viewBox="0 0 24 24" {...p}>
      <path d="M4 5.5 Q8 4 12 6.5 Q16 4 20 5.5 L20 19 Q16 17.6 12 19.6 Q8 17.6 4 19 Z M12 6.5 L12 19.6" {...stroke} strokeWidth={2.2} stroke="currentColor" />
    </Svg>
  );
}

/** Three lines with dots, the "Contents" tab. */
export function ContentsDoodle(p: DoodleProps) {
  return (
    <Svg viewBox="0 0 24 24" {...p}>
      <path
        d="M4 6.2 L5.5 6.2 M9 6 Q14 6.4 20 6 M4 12.1 L5.5 12.1 M9 12 Q14 12.3 20 11.9 M4 18 L5.5 18 M9 18 Q14 17.7 20 18.1"
        {...stroke}
        strokeWidth={2.2}
        stroke="currentColor"
      />
    </Svg>
  );
}

/** Folded map, the "Map" tab. */
export function MapDoodle(p: DoodleProps) {
  return (
    <Svg viewBox="0 0 24 24" {...p}>
      <path d="M3.5 6 L9 4 L15 6.2 L20.5 4.2 L20.5 18 L15 20 L9 17.8 L3.5 19.8 Z M9 4 L9 17.8 M15 6.2 L15 20" {...stroke} strokeWidth={2.2} stroke="currentColor" />
    </Svg>
  );
}
