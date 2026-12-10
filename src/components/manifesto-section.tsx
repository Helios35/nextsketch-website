import { ProcessMapDiagram } from "@/components/process-map-diagram";
import { ProcessPhases } from "@/components/process-section";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { MANIFESTO } from "@/content/copy";

/**
 * The reframe phrase the section exists to land takes the coral payoff
 * treatment, `text-brand` (docs/04-ux-spec.md §Typography: at most a
 * couple of accent words inside a linen display heading; decision-log
 * #47). The phrase lives in src/content beside the headline it is
 * matched against (build-note 34, check 11); the heading degrades to
 * unaccented if the two stop matching.
 */
const ACCENT_PHRASE = MANIFESTO.accentPhrase;

/**
 * **Process mapping (#why, index 03): Why and Process as one section
 * (decision-log #90, V4 unit 06; narrows #55).** In the V4 Home board's
 * order: the heading, **the text in one left column** (`max-w-2xl`, the
 * board's two paragraphs, the second closing on "You keep the map
 * either way." at medium weight), then **the process map and the four
 * phases at the full content width**, as wide as each other and as the
 * What we build cards (Nate's canvas comments, Dec 3). The phases are
 * the live accordion (`ProcessPhases`) on `#process`, so the nav's Why
 * and Process links both still land: `#why` on the section, `#process`
 * on the phases. It follows What we build since #90 (it led the page
 * before).
 *
 * The body no longer drifts (the whisper `Parallax` came off with the
 * right-offset column: one left column under the heading reads as the
 * heading's own text). The history below is the record.
 *
 * Manifesto (#why) — reframe the problem. Rebuilt in place to the
 * hero-derived design system (Redesign Unit 02): a full-width band on
 * `background` with the shared gutter rhythm, the mono "(01)" eyebrow,
 * a Playfair display statement with the coral payoff phrase (no text
 * shadow: it sits on plain `background`, decision-log #47), and the
 * body offset right in the two-column editorial rhythm. Entrances are
 * the shared ScrollReveal at the hero stagger (0 / 120 / 200ms); the
 * body block carries the shared whisper parallax. Under the body, in
 * its column, the process map draws what the body describes
 * (decision-log #60, `process-map-diagram.tsx`).
 */
export function ManifestoSection() {
  const headline = MANIFESTO.headline;
  const phraseStart = headline.indexOf(ACCENT_PHRASE);

  return (
    <section
      id="why"
      aria-labelledby="why-headline"
      className="w-full px-6 py-24 sm:px-8 sm:py-28 lg:px-16 lg:py-36"
    >
      <ScrollReveal>
        <SectionHeading
          index="03"
          eyebrow={MANIFESTO.eyebrow}
          className="max-w-4xl"
        >
          <span id="why-headline">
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
      </ScrollReveal>
      {/* The text, in one left column under the heading. */}
      <div className="max-w-2xl">
        {MANIFESTO.body.map((paragraph, i) => (
          <ScrollReveal key={paragraph} delay={120 + i * 80}>
            <p
              className={`${i === 0 ? "mt-6" : "mt-4"} text-base leading-relaxed text-foreground md:text-lg`}
            >
              {paragraph}
              {i === MANIFESTO.body.length - 1 && (
                <>
                  {" "}
                  <span className="font-medium">{MANIFESTO.keep}</span>
                </>
              )}
            </p>
          </ScrollReveal>
        ))}
      </div>
      {/* The process map (decision-log #60), at the full content width
          since #90: the body's "trace how a request moves from inbox to
          done and mark every step your team repeats by hand", drawn. */}
      <div className="mt-16 md:mt-20">
        <ProcessMapDiagram />
      </div>
      {/* The four phases, as wide as the map, on #process (#90). The
          anchor is not a <section>, so it takes the 5rem scroll margin
          globals.css gives section[id], to clear the fixed bar. */}
      <ProcessPhases
        id="process"
        label={MANIFESTO.phasesLabel}
        className="mt-16 scroll-mt-20 md:mt-20"
      />
    </section>
  );
}
