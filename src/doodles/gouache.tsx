// The shared gouache texture (design/STYLE_GUIDE.md "Texture in hand-coded SVG"):
// turbulence displacement for painted edges plus a grain layer, fixed seeds so
// server and client render the same. Copied exactly from the approved heads v1
// and cats v1 sheets. Put it in a <defs> with an id unique to the drawing.

export function GouacheFilter({ id }: { id: string }) {
  return (
    <filter id={id} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves={2} seed={852} result="w" />
      <feDisplacementMap in="SourceGraphic" in2="w" scale={5} xChannelSelector="R" yChannelSelector="G" result="d" />
      <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves={3} seed={859} result="n" />
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0 0.05 0 0 0 -0.9 0.4" result="na" />
      <feComposite in="na" in2="d" operator="in" result="grain" />
      <feMerge>
        <feMergeNode in="d" />
        <feMergeNode in="grain" />
      </feMerge>
    </filter>
  );
}
