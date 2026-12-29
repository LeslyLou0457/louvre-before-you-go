"use client";

// "Then and now" (PRODUCT.md "06 · The Van Gogh Museum"): two colour chips,
// what was described and what we see today. Never a reconstruction: the
// photo itself is never recoloured.

import { useState } from "react";
import type { Compare } from "@/lib/types";

export default function CompareChips({ compare }: { compare: Compare }) {
  const [then, setThen] = useState(false);
  const shown = then ? compare.then : compare.now;
  return (
    <div className="flex flex-col gap-2">
      <div aria-label={`Colour chip: ${shown.label}`} role="img" className="h-16 rounded-xl border-2 border-ink transition-colors duration-500" style={{ background: shown.color }} />
      <div className="flex gap-2">
        {[
          { k: false, c: compare.now },
          { k: true, c: compare.then },
        ].map(({ k, c }) => (
          <button
            key={String(k)}
            type="button"
            aria-pressed={then === k}
            onClick={() => setThen(k)}
            className={`btn-option flex-1 justify-center text-center ${then === k ? "border-ultramarine" : ""}`}
          >
            {c.label}
          </button>
        ))}
      </div>
      <p className="text-xs text-muted">Colour chips for comparison only, not a reconstruction of the painting.</p>
    </div>
  );
}
