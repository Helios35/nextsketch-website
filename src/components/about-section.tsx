import { Parallax } from "@/components/parallax";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { TeamAvatar } from "@/components/team-avatar";
import { ABOUT } from "@/content/copy";

/**
 * The deliberateness claim the section exists to land takes the coral
 * payoff treatment, `text-brand` (docs/04-ux-spec.md §Typography: at
 * most a couple of accent words inside a linen display heading;
 * decision-log #47). Matched without the trailing period so the
 * sentence's full stop stays linen. The phrase lives in src/content
 * beside the headline it is matched against (build-note 34, check 11);
 * the heading degrades to unaccented if the two stop matching.
 */
const ACCENT_PHRASE = ABOUT.accentPhrase;

/**
 * About (#about): the team you work with (decision-log #63; it was the
 * person behind it, solo, until then; docs/03-site-architecture.md row
 * 7). Same slot, id, nav label and eyebrow. It sits flat on the
 * full-width band with the shared gutter rhythm, the mono "(04)"
 * eyebrow and the coral payoff phrase; entrances are the shared
 * ScrollReveal at the hero stagger (0 / 120+i·80 / 200ms), and the team
 * row carries the section's single whisper parallax, as the portrait it
 * replaces did.
 *
 * **One column, text first** (owner direction, 2026-10-15): the
 * headline, the intro and the body (one paragraph since the V4 board,
 * #92), then the team row beneath them at every width. The text never
 * introduces a person; who each one is lives on the back of their card.
 *
 * **The team row maps `ABOUT.team`**, so a new person is a content edit
 * (a row there plus their two files under /public/team/), never a code
 * change. The row is centred in the section (owner, 2026-10-15: larger,
 * centred). **On tablets and phones the cards stack**, one per row,
 * capped at `max-w-md` (448px), so a card never shrinks to fit beside
 * another (owner, 2026-10-15), however many people there are.
 *
 * **From `lg:` the row reads well with three, four or five people**
 * (#92, V4 unit 08), so Caroline and Devin can join as a content edit:
 * - **three or five: three across**, the row capped at `max-w-4xl` and,
 *   from `xl:`, `max-w-6xl` (#66, amended), so each card is about 283px
 *   from 1024 and 368px from 1280 (at 1280 the 1152px row exactly fills
 *   the section inside its gutters). Five sit three over two;
 * - **four (or one or two): two across** in the `max-w-4xl` row, 436px
 *   cards, the size the row had when it held two, so four sit two over
 *   two rather than three over one.
 * A short last row is centred under the full one, where the V4 board's
 * three-column grid leaves its five hard left. Three across is a
 * six-column grid with each card spanning two, so the first card of a
 * two-card last row starts at column 2 (and a lone one at column 3).
 * The grid keeps the card widths exact (282.67px and 368px, as before);
 * a wrapping flex row with `calc()` widths came out 367.98px at a
 * fractional x once the CSS was minified, and the clips are drawn at
 * their sharpest on whole pixels (build-note 38). Each card is a
 * `TeamAvatar`: its name and title always beneath it, and a flip on
 * click to say who the member is (#63, #64).
 */
export function AboutSection() {
  const headline = ABOUT.headline;
  const phraseStart = headline.indexOf(ACCENT_PHRASE);
  const count = ABOUT.team.length;
  const twoAcross = count <= 2 || count === 4;
  /** Where the short last row of a three-across grid starts (see above). */
  const lastRowStart =
    count % 3 === 2 ? count - 2 : count % 3 === 1 ? count - 1 : -1;
  const lastRowColumn = count % 3 === 2 ? "lg:col-start-2" : "lg:col-start-3";

  return (
    <section
      id="about"
      aria-labelledby="about-headline"
      className="w-full px-6 py-24 sm:px-8 sm:py-28 lg:px-16 lg:py-36"
    >
      <ScrollReveal>
        <SectionHeading index="04" eyebrow={ABOUT.eyebrow}>
          <span id="about-headline">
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
      <div className="mt-8 space-y-6">
        {[ABOUT.intro, ...ABOUT.body].map((paragraph, i) => (
          <ScrollReveal key={paragraph} delay={120 + i * 80}>
            <p className="max-w-prose text-base leading-relaxed text-foreground md:text-lg">
              {paragraph}
            </p>
          </ScrollReveal>
        ))}
      </div>
      <ScrollReveal
        delay={200}
        className={`mx-auto mt-12 w-full max-w-md md:mt-16 lg:max-w-4xl ${
          twoAcross ? "" : "xl:max-w-6xl"
        }`}
      >
        <Parallax speed={0.06}>
          <ul
            className={`grid grid-cols-1 gap-10 lg:gap-6 ${
              twoAcross ? "lg:grid-cols-2" : "lg:grid-cols-6"
            }`}
          >
            {ABOUT.team.map((member, i) => (
              <li
                key={member.id}
                className={
                  twoAcross
                    ? undefined
                    : `lg:col-span-2 ${i === lastRowStart ? lastRowColumn : ""}`
                }
              >
                <TeamAvatar member={member} />
              </li>
            ))}
          </ul>
        </Parallax>
      </ScrollReveal>
    </section>
  );
}
