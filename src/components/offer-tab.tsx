import type { ServiceSlug, StepNumber } from "@/lib/types";

/**
 * The offer tab — decision-log **#67**. Each offering carries its own
 * colour (dark yellow for Agentic System Integration, green for AI
 * Product Development), and it shows as this one mark only: a short 2px line
 * sitting on the top hairline of the surface that holds the offering,
 * at its content's left edge, like an index tab. The home Services
 * cards, the `/pricing` tiers, and on each service route the ribbon,
 * the example and way-in rows (so the diagram in each row is marked
 * without being redrawn) and the agentic lists.
 *
 * **It identifies; it never emphasises.** Coral keeps every job it had
 * on these surfaces (the index diamond, the list diamonds, the CTA; the
 * coral ongoing monthly figure left the tiers with #77), and the tab is
 * smaller than any of them, so a
 * visitor notices coral first. A full-width 2px edge was tried and read
 * before coral on the wide service rows; the 1px hairline recoloured
 * alone was too faint to tell the two cards apart at a glance.
 *
 * **Always a line, always beside the name.** A level's colour is one
 * of five shapes (Brief 2), and two pairs nearly match on dark: the
 * product green and olive (level 5, a product level), the agentic
 * yellow and amber (level 2, an agentic level). Each pair stays inside
 * one offering, but an offer's colour is still never a shape and never
 * appears without the offering's name on the same surface, so neither
 * pair relies on hue alone.
 *
 * Positioned, so nothing moves: the host is `relative` and the tab
 * covers its 1px hairline plus 1px inside it. `className` places it
 * horizontally to the host's own padding. It goes last in the host, so
 * it paints over the hairline in DOM order. Decorative to assistive
 * tech: the name beside it already says which offering this is.
 *
 * **Tokens renamed by job (#80, V4 unit 01), same values.** The two
 * offer tokens became `step-3` (the agentic yellow) and `done` (the
 * product green). The tab reads them until units 04 to 06 replace the
 * surfaces that carry it; it looks exactly as before.
 */
const TAB_COLOUR: Record<ServiceSlug, string> = {
  "agentic-system": "bg-step-3",
  product: "bg-done",
};

/**
 * **A step's tab (#85, V4 unit 04).** The V4 boards put the same tab on
 * each step's tier, in the step's own colour (`step-1`, `step-2`,
 * `step-3`), beside the step's caption and name, so the tab takes a
 * `step` in place of an `offer` rather than being copied. One mark per
 * step (#80): a tab on the card's hairline, and the small square
 * (`StepMark`) beside its caption.
 */
const STEP_TAB_COLOUR: Record<StepNumber, string> = {
  1: "bg-step-1",
  2: "bg-step-2",
  3: "bg-step-3",
};

export function OfferTab(
  props: { className: string } & (
    | { offer: ServiceSlug; step?: never }
    | { step: StepNumber; offer?: never }
  ),
) {
  const colour =
    props.step !== undefined
      ? STEP_TAB_COLOUR[props.step]
      : TAB_COLOUR[props.offer];
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute -top-px h-0.5 w-10 rounded-full ${colour} ${props.className}`}
    />
  );
}
