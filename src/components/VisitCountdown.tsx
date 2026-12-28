"use client";

// The visit countdown on the cover (PRODUCT.md "Visit countdown"): the
// tabby kitten TT, in his yellow bow tie, rolls a ball of yarn whose strand spells the days left (doodles/tt-yarn), counting down
// to the visit day the player picked. The picker only takes a future date.
// No day yet: the sign asks for one. The day itself: "Louvre day!". A day
// that has passed: a gentle line and the picker, to choose the next visit.
// Under the sign, TT says one short line for the state (lib/tt-lines).
// Stored only in localStorage (lib/visit); nothing renders until it is read.

import { useEffect, useId, useState } from "react";
import { ttYarnSvg } from "@/doodles/tt-yarn";
import { ttLine } from "@/lib/tt-lines";
import { daysUntil, formatVisit, getVisit, setVisit, tomorrowIso } from "@/lib/visit";
import { useMuseum } from "@/lib/museum-context";
import { theMuseum } from "@/lib/museums";

type State = { visit: string | null; editing: boolean };

export default function VisitCountdown() {
  const [state, setState] = useState<State | null>(null);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState(false);
  const inputId = useId();
  const { id: museum, callName, cats } = useMuseum();

  useEffect(() => {
    setState({ visit: getVisit(museum), editing: false });
  }, [museum]);

  if (!state) return <div className="mt-5 min-h-[188px]" aria-hidden="true" />;

  const days = state.visit ? daysUntil(state.visit) : null;
  const passed = days !== null && days < 0;
  const picking = state.visit === null || passed || state.editing;
  const min = tomorrowIso();

  let sign: string;
  if (days === null) sign = `When's your ${callName} day?`;
  else if (passed) sign = `Hope ${theMuseum(callName)} was lovely!`;
  else if (days === 0) sign = `${callName} day is today!`;
  else sign = `${days} ${days === 1 ? "day" : "days"} to ${theMuseum(callName)}`;

  let big: string;
  let small: string;
  if (days === null) { big = "?"; small = `pick your ${callName} day`; }
  else if (passed) { big = "♥"; small = "hope it was lovely"; }
  else if (days === 0) { big = "Today!"; small = `${callName} day`; }
  else { big = String(days); small = `${days === 1 ? "day" : "days"} to go`; }

  function save() {
    if (!draft || !setVisit(draft, museum)) {
      setError(true);
      return;
    }
    setError(false);
    setState({ visit: draft, editing: false });
  }

  return (
    <section aria-label="Visit countdown" className="mt-5 flex flex-col items-center">
      <p aria-live="polite" className="sr-only">{sign}</p>
      <div
        aria-hidden="true"
        className="w-full max-w-[360px]"
        dangerouslySetInnerHTML={{ __html: ttYarnSvg(big, small, "", cats) }}
      />
      <p className="mt-1 max-w-[300px] text-center font-hand text-xl leading-snug">
        <span className="sr-only">TT says: </span>
        {ttLine(days === null ? "none" : passed ? "passed" : days === 0 ? "today" : "days", days ?? 0, callName, museum)}
      </p>

      <div className="mt-2 w-full text-center">
        {!picking && state.visit && (
          <p className="text-[15px] text-muted">
            Your visit: {formatVisit(state.visit)}.{" "}
            <button
              type="button"
              onClick={() => {
                setDraft(state.visit ?? "");
                setState({ ...state, editing: true });
              }}
              className="inline-flex min-h-11 items-center font-hand text-lg text-ultramarine underline"
            >
              Change date
            </button>
          </p>
        )}

        {picking && (
          <div className="flex flex-col items-center gap-2">
            <label htmlFor={inputId} className="text-[15px] text-muted">
              {passed
                ? "That visit day has passed. Planning another trip? Pick your next day."
                : "Pick the day you'll visit, and start getting ready now."}
            </label>
            <div className="flex w-full flex-wrap items-center justify-center gap-2">
              <input
                id={inputId}
                type="date"
                min={min}
                value={draft}
                onChange={(e) => {
                  setDraft(e.target.value);
                  setError(false);
                }}
                className="wobbly min-h-12 border-2 border-ink bg-mat px-3 font-read text-base"
              />
              <button type="button" onClick={save} className="btn-primary">
                Set my day
              </button>
              {state.editing && !passed && (
                <button
                  type="button"
                  onClick={() => setState({ ...state, editing: false })}
                  className="inline-flex min-h-11 items-center font-hand text-lg text-ultramarine underline"
                >
                  Cancel
                </button>
              )}
            </div>
            {error && <p className="font-hand text-lg text-ultramarine">Pick a day after today, please.</p>}
          </div>
        )}
      </div>
    </section>
  );
}
