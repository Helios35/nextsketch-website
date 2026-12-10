import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";

interface ServiceProcessProps {
  /** Mono micro-label above the heading ("How we work"). */
  eyebrow: string;
  headline: string;
  /**
   * The heading's coral payoff phrase (docs/04-ux-spec.md §Typography,
   * decision-log #47), matched against `headline` verbatim; the heading
   * degrades to unaccented if the two stop matching (build-note 34,
   * check 11).
   */
  accentPhrase: string;
  /** The four cards, in order. The numerals come from the order. */
  phases: readonly { readonly name: string; readonly description: string }[];
  /** The coral italic aside, on the first card (Map) only. */
  annotation: string;
}

/**
 * Content measure for the service routes (owner direction, 2026-08-30).
 *
 * The bands stay full-width and keep the binding gutter ladder
 * (`px-6 → sm:px-8 → lg:px-16`, §Layout); this centres their **content**
 * so every row stops at the same edge. Without it the two-column rows
 * spread to the full viewport on a wide screen: the `max-w-lg` text
 * column hugged the left gutter while the `max-w-md` visual centred
 * itself in a very wide track, so no two rows lined up and nothing
 * agreed with the band above it.
 *
 * `max-w-6xl` is the value `<Container>` already uses, so no new measure
 * is invented. It sits on an inner wrapper rather than on the band
 * itself because `box-sizing: border-box` would otherwise subtract the
 * gutters from the measure and shrink the content at `lg:` by 128px.
 *
 * **The hero lockup is deliberately outside it.** It has to stay on the
 * viewport gutter, because the nav bar's wordmark is there and the two
 * must land in the same place across the 80px handoff. Centring it with
 * the content would reintroduce the jump the zero-height sticky wrapper
 * exists to prevent.
 */
const MEASURE = "mx-auto w-full max-w-6xl";

/**
 * "How we work" on the step pages (decision-log **#88**, V4 unit 05;
 * "How it works" on the service routes since **#30**): four numbered
 * cards under a heading.
 *
 * **Each step page brings its own four (#88).** The V4 boards give each
 * step its own heading and cards ("Map. Plan. Set up. Automate.", "Map.
 * Build. Launch. Own it.", "Map. Build. Validate. Optimize."), so the
 * component takes them as props instead of reading `PROCESS`, the home
 * page's four canonical phases (Taxonomy §2), which it read until #88.
 * Every board puts the coral italic aside on Map, the first card.
 *
 * **Why this is not `<ProcessSection>`.** That component is the home
 * page's interactive centerpiece: a native `<details name>` exclusive
 * accordion, `#process` in the nav, index `(03)` in the page's section
 * rhythm. Reusing it here would put a second element with `id="process"`
 * on a route that also links to `/#process`, and would import the home
 * page's section numbering onto a page that has none. Until #88 the
 * content was shared and the component was not; since #88 neither is,
 * because each step page says its own four.
 *
 * **Layout is adapted from an owner-supplied reference** (2026-08-28),
 * which contributed **layout only** — the posture PR #27 took with the
 * gallery reference and build-note 23 took with the pricing reference.
 * What it contributed: a titled block above a numbered card row, with
 * the numeral **outside and above** each card rather than inside it as
 * a mono tag. What it did not:
 *
 * - **Its visual mock inside each card.** Those are product
 *   screenshots of the reference's own app. We have no such asset for a
 *   phase, and inventing one is Rule 4.3.
 * - **Three steps.** The process is four phases and has been since
 *   Taxonomy §2; the grid takes four columns, not three.
 * - **Its pill eyebrow and grey card fill.** The eyebrow is the mono
 *   micro-label, and the fill is this system's `card`. Its rounded
 *   cards are no longer refused: fin's `rounded-xl` is the card radius
 *   since decision-log #48.
 *
 * The numeral is the card's position ("01" to "04") at display size in `muted-foreground`,
 * the text floor (#47: there is no dimmer legal text step), set in
 * Inter like every figure, `aria-hidden` because it is the reference's
 * visual scaffold and the reading order already carries the sequence.
 * On `/` the same
 * number is announced, because there it is the accordion row's only
 * position marker.
 *
 * **Cards are solid `card`, not §Surfaces' translucent-plus-blur.**
 * That recipe exists so a card reads over moving footage; the
 * service routes mount none, so there is nothing
 * behind the card to blur. Same call, same reason, as the Work band
 * (build-note 20) and the `/pricing` tiers (23). **No text shadow on
 * the heading** for the matching reason: it sits on plain `background`,
 * where §Typography bans it.
 *
 * Server component. Entrances are the shared `ScrollReveal` at the hero
 * stagger (heading 0ms, cards 120 + i·80ms).
 */
export function ServiceProcess({
  eyebrow,
  headline,
  accentPhrase,
  phases,
  annotation,
}: ServiceProcessProps) {
  const phraseStart = headline.indexOf(accentPhrase);

  return (
    <section
      aria-labelledby="service-process-headline"
      className="w-full px-6 py-24 sm:px-8 sm:py-28 lg:px-16 lg:py-32"
    >
      <div className={MEASURE}>
        <ScrollReveal>
          <SectionHeading
            as="h2"
            eyebrow={eyebrow}
            className="max-w-4xl"
          >
            <span id="service-process-headline">
              {phraseStart === -1 ? (
                headline
              ) : (
                <>
                  {headline.slice(0, phraseStart)}
                  <span className="text-brand">{accentPhrase}</span>
                  {headline.slice(phraseStart + accentPhrase.length)}
                </>
              )}
            </span>
          </SectionHeading>
        </ScrollReveal>
        <div className="mt-14 grid gap-4 md:mt-20 md:grid-cols-2 xl:grid-cols-4">
          {phases.map((phase, i) => (
            <ScrollReveal
              key={phase.name}
              delay={120 + i * 80}
              className="h-full"
            >
              {/* flex-col + grow on the card so the four cards match
                height across a row whose phase copy runs to different
                lengths, while the numeral above stays on its own line. */}
              <div className="flex h-full flex-col">
                <p
                  aria-hidden="true"
                  className="font-sans text-5xl leading-[1.05] font-medium tracking-tight text-muted-foreground tabular-nums md:text-6xl"
                >
                  {String(i + 1).padStart(2, "0")}
                </p>
                <div className="mt-5 flex grow flex-col rounded-xl border border-border bg-card p-6 transition-colors duration-150 hover:border-muted-foreground/50 md:p-8">
                  <h3 className="font-sans text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                    {phase.name}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-foreground">
                    {phase.description}
                  </p>
                  {/* The one sanctioned italic (§Color), on Map, the
                    first card on every board (Map since decision-log
                    #55), so the differentiator is not dropped on the
                    pages a search visitor lands on first. */}
                  {i === 0 && (
                    <p className="mt-5 font-serif text-brand italic">
                      {annotation}
                    </p>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
