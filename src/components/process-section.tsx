import { PlusIcon } from "@/components/plus-icon";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { PROCESS } from "@/content/copy";

/**
 * The four phases (Map, Build, Validate, Optimize), the home page's
 * interactive centerpiece: decision-log #55, and since **#90** (V4 unit
 * 06) **under the process map in Process mapping** (`#why`), on the
 * `#process` anchor, so the nav's Process link still lands on them. It
 * was its own section, Process (03), until #90 (`ProcessSection` below,
 * now dormant); the V4 Home board makes Why and Process one section.
 *
 * **The live accordion, unchanged** (build-note 03, rebuilt in Redesign
 * Unit 02): a native `<details name>` exclusive accordion, so one phase
 * is open at a time and it works without JS (Business Rules E3) and by
 * keyboard; phase rows divided by `border` hairlines with the closing
 * one on the container; the row's number turning coral when open; the
 * phase name in Inter semibold; the shared `PlusIcon` turning to ×; the
 * first phase (Map) open on load, carrying the coral Playfair-italic
 * aside, the one sanctioned italic. Rows reveal through `ScrollReveal`
 * at 120 + i·80ms. It runs the full content width, as wide as the map
 * above it and the step cards (Nate's canvas comments, Dec 3).
 *
 * The container is a named group (`label`, the board's "How we work"),
 * so assistive tech hears what the four rows are now that no heading
 * sits over them. `className` places it under the map.
 */
export function ProcessPhases({
  id,
  label,
  className,
}: {
  id?: string;
  label: string;
  className?: string;
}) {
  return (
    /* The closing hairline lives on the container: `last:` on the
       <details> would fire on every row (each is the sole child of its
       ScrollReveal wrapper) and double the dividers. */
    <div
      id={id}
      role="group"
      aria-label={label}
      className={`border-b border-border ${className ?? ""}`}
    >
      {PROCESS.phases.map((phase, i) => (
        <ScrollReveal key={phase.slug} delay={120 + i * 80}>
          <details
            name="process-phase"
            open={i === 0}
            className="group border-t border-border"
          >
            <summary className="flex cursor-pointer list-none items-baseline gap-5 py-6 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:gap-8 md:py-8 [&::-webkit-details-marker]:hidden">
              <span className="inline-flex w-10 shrink-0 justify-center font-mono text-sm tracking-[0.14em] text-muted-foreground transition-colors duration-150 group-open:text-brand md:w-14 md:text-base">
                {phase.order}
              </span>
              <span className="grow font-sans text-2xl font-semibold tracking-tight text-foreground md:text-4xl">
                {phase.name}
              </span>
              <span className="flex shrink-0 self-center text-muted-foreground">
                <PlusIcon />
              </span>
            </summary>
            <div className="pb-8 pl-15 md:pb-10 md:pl-22">
              <p className="max-w-prose text-base leading-relaxed text-foreground md:text-lg">
                {phase.description}
              </p>
              {phase.slug === PROCESS.annotationPhase && (
                <p className="mt-5 font-serif text-brand italic">{PROCESS.annotation}</p>
              )}
            </div>
          </details>
        </ScrollReveal>
      ))}
    </div>
  );
}

/**
 * DORMANT since #90 (V4 unit 06): Process as its own section (#process,
 * index 03), the phases under "How we work" / "Map. Build. Validate.
 * Optimize." Nothing renders it; Process mapping renders
 * `ProcessPhases` instead. Kept so the record compiles, as retired
 * sections stay here (#13, #78).
 */
export function ProcessSection() {
  const headline = PROCESS.headline;
  const phraseStart = headline.indexOf(PROCESS.accentPhrase);

  return (
    <section
      aria-labelledby="process-headline"
      className="w-full px-6 py-24 sm:px-8 sm:py-28 lg:px-16 lg:py-36"
    >
      <ScrollReveal>
        <SectionHeading
          index="03"
          eyebrow={PROCESS.eyebrow}
          className="max-w-4xl"
        >
          <span id="process-headline">
            {phraseStart === -1 ? (
              headline
            ) : (
              <>
                {headline.slice(0, phraseStart)}
                <span className="text-brand">{PROCESS.accentPhrase}</span>
                {headline.slice(phraseStart + PROCESS.accentPhrase.length)}
              </>
            )}
          </span>
        </SectionHeading>
      </ScrollReveal>
      <ProcessPhases label={PROCESS.eyebrow} className="mt-14 md:mt-20" />
    </section>
  );
}
