// Lulu and the baguette (PRODUCT.md "Visit countdown and baguette progress").
// Lulu is drawn in style 3 (./cats3.ts: hand-typed SVG, flat chubby
// silhouette, crayon stripes, paper grain; no AI images). The baguette keeps
// the approved baguette v1 art, whose shapes live in ./art-data.ts.
//
// - LuluBite: Lulu, the silver tabby in her red beret (a red cap at the NGA), biting the food bar.
// - LuluFull: Lulu sitting, belly round and full, for the cleared pages.
// - Baguette: the loaf the progress bar is made of (baguette v1 crust).

import type { CSSProperties } from "react";
import { BAGUETTE } from "./art-data";
import { luluBiteSvg, luluFullSvg, type CatLook } from "./cats3";

type DoodleProps = { className?: string; style?: CSSProperties; title?: string };

/** Named image when a title is given, decorative otherwise. */
const a11y = (title?: string) => (title ? { role: "img", "aria-label": title } : { "aria-hidden": true as const });

function Drawn({ svg, className, style, title }: DoodleProps & { svg: string }) {
  return <span className={`block [&>svg]:block [&>svg]:h-full [&>svg]:w-full ${className ?? ""}`} style={style} {...a11y(title)} dangerouslySetInnerHTML={{ __html: svg }} />;
}

/** Lulu's head, mouth open on the end of the baguette. */
export function LuluBite({ look = "paris", ...p }: DoodleProps & { look?: CatLook }) {
  return <Drawn svg={luluBiteSvg(`lulubite${look}`, "", look)} {...p} />;
}

/** Lulu sitting, belly round and full, eyes shut happily. */
export function LuluFull({ look = "paris", ...p }: DoodleProps & { look?: CatLook }) {
  return <Drawn svg={luluFullSvg(`lulufull${look}`, "", look)} {...p} />;
}

/**
 * The baguette v1 loaf, `eaten` (0 to 1) gone from the left end. The design
 * sheet eats from the right; here the whole drawing is mirrored so the bite
 * travels left to right with Lulu. One scalloped clip path slides along:
 * x = 95 + (1 - eaten) * 925 in the sheet's own coordinates.
 */
export function Baguette({ eaten, uid, className, style, title }: DoodleProps & { eaten: number; uid: string }) {
  const x = (95 + (1 - eaten) * 925).toFixed(1);
  const show = eaten > 0 ? 1 : 0;
  const t = `translate(${x} 0)`;
  const B = BAGUETTE;
  return (
    <svg viewBox="0 0 1000 100" className={className} style={style} {...a11y(title)}>
      <defs>
        <filter id={`gw${uid}`} x="-2%" y="-20%" width="104%" height="140%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.035 0.09" numOctaves={2} seed={41} result="w" />
          <feDisplacementMap in="SourceGraphic" in2="w" scale={4} xChannelSelector="R" yChannelSelector="G" result="d" />
          <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves={3} seed={44} result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.25 0 0 0 0 0.12 0 0 0 0 0.03 0 0 0 -0.9 0.42" result="na" />
          <feComposite in="na" in2="d" operator="in" result="grain" />
          <feMerge>
            <feMergeNode in="d" />
            <feMergeNode in="grain" />
          </feMerge>
        </filter>
        <linearGradient id={`crust${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F2C25E" />
          <stop offset=".45" stopColor="#E39A3A" />
          <stop offset=".8" stopColor="#C46E27" />
          <stop offset="1" stopColor="#8E4A1C" />
        </linearGradient>
        <linearGradient id={`toast${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7A3A12" stopOpacity=".45" />
          <stop offset=".08" stopColor="#7A3A12" stopOpacity="0" />
          <stop offset=".92" stopColor="#7A3A12" stopOpacity="0" />
          <stop offset="1" stopColor="#7A3A12" stopOpacity=".45" />
        </linearGradient>
        <clipPath id={`bite${uid}`}>
          <path transform={t} d={B.bite} />
        </clipPath>
        <clipPath id={`body${uid}`}>
          <path d={B.body} />
        </clipPath>
      </defs>
      <g transform="translate(1000 0) scale(-1 1)">
        <g filter={`url(#gw${uid})`}>
          <g clipPath={`url(#bite${uid})`}>
            <path d={B.body} fill={`url(#crust${uid})`} />
            <g clipPath={`url(#body${uid})`}>
              <g dangerouslySetInnerHTML={{ __html: B.blooms }} />
              <rect width="1000" height="100" fill={`url(#toast${uid})`} />
              <g dangerouslySetInnerHTML={{ __html: B.speck + B.scores }} />
              <path transform={t} d={B.line} fill="none" stroke="#F6DFA8" strokeWidth="16" opacity={show} />
              <path transform={t} d={B.line} fill="none" stroke="#E7C27A" strokeWidth="5" opacity={show * 0.7} strokeDasharray="2 5" />
            </g>
            <path d={B.outline} fill="none" stroke="#2A1C17" strokeWidth="2.4" strokeLinejoin="round" />
            <g dangerouslySetInnerHTML={{ __html: B.slashes }} />
            <g clipPath={`url(#body${uid})`}>
              <path transform={t} d={B.line} fill="none" stroke="#2A1C17" strokeWidth="2.2" opacity={show} />
            </g>
          </g>
          <g transform={t} opacity={show} dangerouslySetInnerHTML={{ __html: B.crumbs }} />
        </g>
      </g>
    </svg>
  );
}
