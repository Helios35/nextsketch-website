import type { StepNumber } from "@/lib/types";

/**
 * A step's colour mark (decision-log #80): the small square the V4
 * boards put beside a step's caption ("Step 1 · AI Strategy & Setup"),
 * 10px with 2px corners, in that step's colour (`step-1` blue, `step-2`
 * purple, `step-3` ochre).
 *
 * **It identifies; it never emphasises.** Coral keeps every job it has;
 * this only says which step a thing is. It is always beside the step's
 * caption, which does the work too, so colour alone never tells two
 * steps apart, and it is hidden from assistive tech for the same
 * reason. Drawn first in the call form (#82); the step cards, step pages
 * and What we do reuse it (V4 units 04 to 07).
 */
const MARK_COLOUR: Record<StepNumber, string> = {
  1: "bg-step-1",
  2: "bg-step-2",
  3: "bg-step-3",
};

export function StepMark({ step }: { step: StepNumber }) {
  return (
    <span
      aria-hidden="true"
      className={`size-2.5 shrink-0 rounded-[2px] ${MARK_COLOUR[step]}`}
    />
  );
}
