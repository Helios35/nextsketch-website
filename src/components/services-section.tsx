import { INLINE_LINK_CLASS } from "@/components/arrow-link";
import { OfferTab } from "@/components/offer-tab";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCta } from "@/components/service-cta";
import { StepMark } from "@/components/step-mark";
import { WaitlistBand } from "@/components/waitlist-band";
import { PRICING } from "@/content/pricing";
import {
  SERVICES_ACCENT_PHRASE,
  SERVICES_EYEBROW,
  SERVICES_HEADLINE,
  SERVICES_INTRO,
} from "@/content/services";
import { STEPS, stepLabel } from "@/content/steps";
import { STEP_ROUTES } from "@/lib/types";

/**
 * The promise the section exists to land takes the coral payoff
 * treatment, `text-brand` (docs/04-ux-spec.md §Typography: at most a
 * couple of accent words inside a linen display heading; decision-log
 * #47). The phrase lives in src/content beside the headline it is
 * matched against (build-note 34, check 11); the heading degrades to
 * unaccented if the two stop matching.
 */
const ACCENT_PHRASE = SERVICES_ACCENT_PHRASE;

/**
 * What we build (#services, index 02): **the three steps** (decision-log
 * #90, V4 unit 06), in order, as the V4 Home board draws them. It was
 * the two offerings (#53) with the five levels band above them (#69)
 * until #90; the band left with it, the last level surface on the site
 * (sprint decision D8).
 *
 * **The heading and intro are the board's**, word for word: "Start
 * small. Grow when it pays off." and "Three steps. Most clients start
 * with Step 1...", closing on the inline coral "See pricing" link.
 *
 * **Each card, top to bottom, as the board:** the index behind the
 * coral diamond; the step's name, linked to its step page; its one line
 * in `muted-foreground`; the step's caption ("Step 1 · Most clients
 * start here") behind its colour mark (`StepMark`, #80); what it covers;
 * **its monthly price** (call O2, #89: "$1,198 per month", the figure
 * from `STEPS`, the unit `/pricing`'s; the board has no price row, so
 * the placement is builder DRAFT); the "Next" line; and the step's
 * button. Every string is `STEPS`' `home` lines (#79, #90), so a card
 * can never name, price or label a step differently from `/pricing`, the
 * step pages or the call form. Three across from `lg:` (two then one
 * from `md:`), as the board's grid.
 *
 * **The whole card opens its step page (#70's pattern, kept):** the name
 * is the one link, and its `::after` is stretched over the card
 * (`after:absolute after:inset-0`, the card is the nearest positioned
 * box), so a click anywhere on the card follows it and a screen reader
 * hears the step's name as the link once. The button sits above that
 * layer (`relative z-10`) and opens the call form with the card's step
 * picked (#82); its accessible name adds the step's name ("Start with
 * Step 1, AI Strategy & Setup"), as the board's does. The name rests as
 * the linen heading under a `muted-foreground` hairline and takes coral
 * only on hover and focus, so coral is spent once per card at rest, on
 * the button. The step's colour sits on the card twice, both as marks
 * beside its name or caption (#80): the tab on the top hairline
 * (`OfferTab` with `step`) and the square beside the caption.
 *
 * Unchanged: the waitlist band under the cards (#58), the solid `card`
 * panels at fin's radius (#47, #48), and the transparent band on the
 * page's `background`.
 */
export function ServicesSection() {
  const headline = SERVICES_HEADLINE;
  const phraseStart = headline.indexOf(ACCENT_PHRASE);

  return (
    <section
      id="services"
      aria-labelledby="services-headline"
      className="w-full px-6 py-24 sm:px-8 sm:py-28 lg:px-16 lg:py-36"
    >
      <div>
        <ScrollReveal>
          <SectionHeading
            index="02"
            eyebrow={SERVICES_EYEBROW}
            className="max-w-4xl"
          >
            <span id="services-headline">
              {phraseStart === -1 ? (
                headline
              ) : (
                <>
                  {headline.slice(0, phraseStart)}
                  <span className="text-brand">{ACCENT_PHRASE}</span>
                  {headline.slice(phraseStart + ACCENT_PHRASE.length)}
                </>
              )}
            </span>
          </SectionHeading>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground md:text-lg">
            {SERVICES_INTRO.text}{" "}
            <a href={SERVICES_INTRO.link.href} className={INLINE_LINK_CLASS}>
              {SERVICES_INTRO.link.label}
            </a>
            .
          </p>
        </ScrollReveal>
        <div className="mt-14 grid gap-4 md:mt-20 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((step, i) => (
            <ScrollReveal
              key={step.number}
              delay={120 + i * 80}
              className="h-full"
            >
              {/* flex-col + mt-auto on the button row so the three
                  buttons line up across cards whose copy runs to
                  different lengths. `relative` holds the step's tab and
                  the name link's stretched hit area (#70). */}
              <div className="relative flex h-full flex-col rounded-xl border border-border bg-card p-6 transition-colors duration-150 hover:border-muted-foreground/50 md:p-8">
                <p className="flex items-center gap-3 font-mono text-[0.7rem] tracking-[0.14em] uppercase text-muted-foreground">
                  {/* Click-through: a rotated mark paints above the
                      card's stretched link (#70), so it would eat a click. */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none h-1.5 w-1.5 rotate-45 bg-brand"
                  />
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-6 font-sans text-lg font-semibold tracking-tight text-foreground md:text-xl">
                  <a
                    href={STEP_ROUTES[step.number]}
                    className="underline decoration-muted-foreground underline-offset-4 transition-colors duration-150 after:absolute after:inset-0 after:rounded-xl hover:text-brand hover:decoration-brand focus-visible:text-brand focus-visible:decoration-brand focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ring"
                  >
                    {step.name}
                  </a>
                </h3>
                <p className="mt-2 text-base font-medium text-muted-foreground">
                  {step.home.line}
                </p>
                <p className="mt-4 flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.14em] uppercase text-muted-foreground">
                  <StepMark step={step.number} />
                  {stepLabel(step.number)} · {step.home.tag}
                </p>
                <p className="mt-4 text-base leading-relaxed text-foreground">
                  {step.home.covers}
                </p>
                {/* The step's monthly price (call O2, #89, #90). The
                    board has no price row: builder DRAFT placement, in
                    the card's own type scale, the figure at the body
                    size in Inter `font-medium` with tabular figures
                    (§Typography: figures are Inter), the unit in
                    `muted-foreground`. */}
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  <span className="font-medium text-foreground tabular-nums">
                    {step.price}
                  </span>{" "}
                  {PRICING.perMonth}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {step.home.next}
                </p>
                <div className="mt-auto pt-6">
                  {/* Above the card's stretched link (#70), so it still
                      opens the call form with this step picked. */}
                  <span className="relative z-10 inline-flex">
                    <ServiceCta
                      label={step.cta}
                      step={step.number}
                      service={step.name}
                    />
                  </span>
                </div>
                {/* The step's colour (#80), on the card's top hairline
                    above the index; coral keeps the index's diamond and
                    the button. */}
                <OfferTab step={step.number} className="left-6 md:left-8" />
              </div>
            </ScrollReveal>
          ))}
        </div>
        <WaitlistBand />
      </div>
    </section>
  );
}
