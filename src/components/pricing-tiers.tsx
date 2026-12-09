import { ModalTrigger } from "@/components/modal-trigger";
import { OfferTab } from "@/components/offer-tab";
import { StepMark } from "@/components/step-mark";
import { PRICING, PRICING_TIERS } from "@/content/pricing";
import { stepLabel, stepOf } from "@/content/steps";
import { STEP_ROUTES, type PricingTier } from "@/lib/types";

/**
 * The pricing tiers (`/pricing`): decision-log #25; two from #56, one
 * per offering; **three since #85** (V4 unit 04), one per step, as the
 * V4 Pricing board draws them.
 *
 * Composition is adapted from an owner-supplied pricing-module
 * reference, which contributed **layout only**, the same posture PR #27
 * took with the gallery reference: a titled block above a card grid,
 * each card running name -> description -> price -> included list ->
 * CTA. Its own vocabulary was refused wholesale (no new dependencies,
 * no billing toggle, no recommended tier, no struck-out exclusions, no
 * seat counts, no hover lift: state is shown by colour, fin). The list
 * marker is the §Interaction-vocabulary coral diamond; the button is the
 * shared `<Button>` through `<ModalTrigger>`.
 *
 * **Each card, as the board draws it (#85):**
 *
 * 1. the step's name, a link to its page (V4 unit 05 builds the pages;
 *    until then the links 404, which the sprint expects), then its
 *    caption line ("Step 1. Where most clients start.") behind the
 *    step's colour mark (`StepMark`, #80). The five-level marks and
 *    lines that sat here (#69) are gone (D8);
 * 2. the line under it;
 * 3. the price: the step's label ("While we work"), its monthly figure
 *    with "per month", and its term ("Two months minimum. Planned for
 *    about three.");
 * 4. the "after" band under a hairline: what the client keeps (Step 1)
 *    or owns (Steps 2 and 3, `font-medium`), "Ongoing work is priced
 *    separately." where it applies (#77), and the line that names the
 *    next step, with that step's name as a coral text link to its page;
 * 5. "Included";
 * 6. the step's button ("Start with Step 1", "Plan your tool", "Scope
 *    your system"), which opens the call form with that step picked
 *    (#82).
 *
 * Every figure, name, label, term and button is the step's (`STEPS`,
 * #79), so a tier cannot drift from the rest of the site. The tab on the
 * card's hairline is the step's colour (`OfferTab` with `step`).
 *
 * **Surface.** Solid `card` with a `border` hairline and fin's
 * `rounded-xl` (#47, #48), the `muted-foreground/50` hover lift, not the
 * glass recipe: `/pricing` mounts no video, so there is nothing behind a
 * card to blur.
 *
 * **Every band starts on the same line across a row: CSS subgrid.**
 * Each card is a **six-row subgrid** sharing its neighbours' row tracks,
 * so each band's track is the tallest across the row and the bands start
 * together. Content-driven, so it survives a copy edit, a font swap and
 * every breakpoint.
 *
 * 1. **A subgrid cannot reliably override the row gap it inherits.** So
 *    the **parent** carries `gap-x-4 gap-y-0` and the row separation is
 *    a uniform `mb-4` on the cards. **Three cards (#85):** from `md` two
 *    sit side by side and the third wraps to a second row, so the
 *    `mb-4` holds until `lg`, where all three share one row (the board
 *    drew `md:mb-0`, which left the wrapped row touching the first).
 * 2. **Identical padding on every card preserves alignment**: all three
 *    carry `p-6 md:p-8`.
 *
 * Server component: `<ModalTrigger>` is the only interactive part.
 */

const LINK_CLASS =
  "text-brand underline underline-offset-4 transition-colors duration-150 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/**
 * One labelled list row inside a tier card: the mono micro-label over
 * the system's coral-diamond list. A tier with no items for a row shows
 * no list rather than an invented one (Rule 4.3), and the cell
 * collapses to nothing.
 */
function TierList({
  label,
  items,
}: {
  label: string;
  items: readonly string[];
}) {
  return (
    <div className={items.length > 0 ? "mt-8" : undefined}>
      {items.length > 0 && (
        <>
          <p className="font-mono text-[0.7rem] tracking-[0.14em] uppercase text-muted-foreground">
            {label}
          </p>
          <ul className="mt-4 space-y-3">
            {items.map((item) => (
              <li key={item} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-brand"
                />
                <span className="text-base leading-relaxed text-foreground">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export function PricingTiers() {
  return (
    <section
      aria-labelledby="pricing-tiers-heading"
      className="w-full px-6 pb-24 sm:px-8 lg:px-16 lg:pb-32"
    >
      <h2 id="pricing-tiers-heading" className="sr-only">
        {PRICING.tiersHeading}
      </h2>
      <div className="grid gap-x-4 gap-y-0 md:grid-cols-2 lg:grid-cols-3">
        {/* Widened to PricingTier: `as const satisfies` narrows each entry
            to its own literal type, so an optional field would not exist
            on a tier that omits it. */}
        {PRICING_TIERS.map((tier: PricingTier) => {
          const step = stepOf(tier.step);
          const next = step.pricing.next;
          return (
            /* Six-row subgrid: the row tracks are the parent's, so every
               card's bands start on the same line as its neighbours'.
               `relative` holds the step's tab, which is absolutely
               positioned and so takes no subgrid row. */
            <div
              key={tier.step}
              className="relative row-span-6 mb-4 grid grid-rows-subgrid rounded-xl border border-border bg-card p-6 transition-colors duration-150 hover:border-muted-foreground/50 md:p-8 lg:mb-0"
            >
              {/* Row one: the step's name, linked to its page, then its
                  caption line behind its colour mark. */}
              <div>
                <h3 className="font-sans text-lg font-semibold tracking-tight text-foreground md:text-xl">
                  <a
                    href={STEP_ROUTES[tier.step]}
                    className="underline decoration-muted-foreground underline-offset-4 transition-colors duration-150 hover:text-brand hover:decoration-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    {step.name}
                  </a>
                </h3>
                <p className="mt-3 flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                  <span className="mt-1 flex shrink-0 items-center gap-1">
                    <StepMark step={tier.step} />
                  </span>
                  {stepLabel(tier.step)}. {step.pricing.line}
                </p>
              </div>
              <p className="mt-3 text-base leading-relaxed text-foreground">
                {tier.description}
              </p>

              {/* Price block. The figure is set as a figure (Inter,
                  tabular numerals, never Playfair: fin §1), and its
                  caption states the term, so the commitment is on every
                  card (#25). */}
              <div className="mt-8">
                <p className="font-mono text-[0.7rem] tracking-[0.14em] uppercase text-muted-foreground">
                  {step.priceLabel}
                </p>
                <p className="mt-2 font-sans text-3xl leading-[1.05] font-medium tracking-tight text-foreground tabular-nums">
                  {step.price}
                  <span className="text-base font-normal tracking-normal text-muted-foreground">
                    {" "}
                    {PRICING.perMonth}
                  </span>
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.term}
                </p>
              </div>

              {/* The after band (#77, #85): what the client keeps or owns,
                  "Ongoing work is priced separately." where it applies,
                  and the next step, linked. No figure. */}
              <div className="mt-6 border-t border-border pt-6">
                <p className="font-mono text-[0.7rem] tracking-[0.14em] uppercase text-muted-foreground">
                  {tier.afterLabel}
                </p>
                <p className="mt-2 text-base leading-relaxed text-foreground">
                  {tier.keeps !== undefined && <>{tier.keeps} </>}
                  {tier.ownership !== undefined && (
                    <>
                      <span className="font-medium">{tier.ownership}</span>{" "}
                    </>
                  )}
                  {tier.ongoing !== undefined && <>{tier.ongoing} </>}
                  {next !== undefined && (
                    <>
                      {next.lead}
                      <a href={STEP_ROUTES[next.step]} className={LINK_CLASS}>
                        {stepLabel(next.step)}
                      </a>
                      {next.tail}
                    </>
                  )}
                </p>
              </div>

              {/* Row five: what the paid months deliver. Always rendered,
                  even empty: the six-row spans must match across cards or
                  the subgrids stop aligning. */}
              <TierList label={PRICING.featuresLabel} items={tier.features} />

              <div className="mt-8">
                <ModalTrigger variant="ghost" step={tier.step} className="w-full">
                  {step.cta}
                </ModalTrigger>
              </div>
              {/* The step's own colour (#80), on the card's hairline; the
                  diamonds stay coral. */}
              <OfferTab step={tier.step} className="left-6 md:left-8" />
            </div>
          );
        })}
      </div>
      <p className="mt-10 max-w-2xl text-base leading-relaxed text-muted-foreground">
        {PRICING.footnote}
      </p>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
        {PRICING.marketing}
      </p>
    </section>
  );
}
