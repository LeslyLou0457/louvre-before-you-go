"use client";

// "Open the letter" (PRODUCT.md "06 · The Van Gogh Museum"): an envelope with
// a postmark; one tap opens it to a short real excerpt with its cite. A real
// quote, so it carries quotation marks.

import type { Letter } from "@/lib/types";

type Props = { letter: Letter; open: boolean; onOpen: () => void };

export default function LetterCard({ letter, open, onOpen }: Props) {
  const postmark = (
    <span
      aria-hidden="true"
      className={`absolute right-3 top-3 grid place-items-center rounded-full border-2 border-[#b8432f] bg-[#f3ead2]/80 text-center font-extrabold uppercase leading-tight text-[#b8432f] transition-all ${
        open ? "h-16 w-16 text-[0.55rem]" : "h-24 w-24 -rotate-12 text-[0.7rem]"
      }`}
    >
      <span>
        {letter.postmark.map((l) => (
          <span key={l} className="block">
            {l}
          </span>
        ))}
      </span>
    </span>
  );
  if (!open) {
    return (
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open the letter: ${letter.to}, postmarked ${letter.postmark.join(" ")}`}
        className="relative min-h-36 w-full rounded-md border-2 border-ink bg-[#f3ead2] p-4 text-left"
      >
        {/* The flap: two ink lines meeting in the middle. */}
        <svg aria-hidden="true" viewBox="0 0 100 30" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-16 w-full">
          <path d="M0 0 L50 30 L100 0" fill="none" stroke="#1f1f1f" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
        </svg>
        {postmark}
        <span className="mt-20 block font-hand text-xl">{letter.to}</span>
        <span className="block font-hand text-lg text-muted">Tap to open</span>
      </button>
    );
  }
  return (
    <figure className="m-rise relative rounded-md border-2 border-ink bg-[#f3ead2] p-4 pr-20">
      {postmark}
      <blockquote className="font-hand text-[1.4rem] leading-snug">“{letter.quote}”</blockquote>
      <figcaption className="mt-2 text-xs font-semibold text-muted">{letter.cite}</figcaption>
    </figure>
  );
}
