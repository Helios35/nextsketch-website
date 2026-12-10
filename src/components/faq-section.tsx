import { INLINE_LINK_CLASS } from "@/components/arrow-link";
import { PlusIcon } from "@/components/plus-icon";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import type { FaqItem } from "@/lib/types";

interface FaqSectionProps {
  /** The heading's id, for the section's `aria-labelledby`. Unique per page. */
  headingId: string;
  /** Mono micro-label above the heading ("Questions"). */
  eyebrow: string;
  /**
   * Home's structural index, "(05)" (#90): the coral "(nn)" Home's
   * sections carry before the eyebrow. Omitted on `/pricing` and the
   * step pages, which have no section numbers.
   */
  index?: string;
  /** The display heading ("Pricing questions."). */
  headline: string;
  /** Its coral payoff phrase, matched against `headline` verbatim. */
  accentPhrase: string;
  items: readonly FaqItem[];
  /**
   * The `<details name>` group: one open at a time within it. Unique per
   * page, so two question lists on one page never close each other.
   */
  name: string;
  /** The section's anchor, when it has one (Home's `#faq`, V4 unit 06). */
  id?: string;
  /** The section's own padding, which differs by page. */
  className?: string;
}

/**
 * The questions pattern (decision-log #85; revived from the dormant FAQ
 * section, #13): the V4 boards' "Questions" block, first on `/pricing`
 * (V4 unit 04), then the step pages and Home (units 05 and 06) with
 * their own questions.
 *
 * **The live Process accordion, reused, not forked** (build-note 03):
 * a native `<details name>` exclusive accordion, so one answer is open
 * at a time; hairline dividers with the closing one on the container;
 * the shared `PlusIcon` turning to × as a row opens; the question going
 * coral when open; the first row open on arrival, as the board draws
 * it. The `SectionHeading` above it carries the mono eyebrow and the
 * Playfair heading with its coral payoff word.
 *
 * Works without JavaScript (Business Rules E3): every answer opens
 * natively, and keyboard users open a row with Enter or Space on its
 * question, which is a real `<summary>` (a button to assistive tech,
 * announcing expanded or collapsed). Rows reveal on scroll through
 * `ScrollReveal` (motion-safe; reduced motion shows them at once).
 *
 * The section it replaced, the old six Messaging Kit Q&As under "Common
 * questions" (`FAQ_ITEMS`, `FAQ.headline`), stays dormant on disk.
 *
 * **Home (#90, V4 unit 06)** passes `index` ("(05)") and `id="faq"`,
 * and its "How much does it cost?" closes on a link (`FaqItem.link`,
 * the inline coral link).
 */
export function FaqSection({
  headingId,
  eyebrow,
  index,
  headline,
  accentPhrase,
  items,
  name,
  id,
  className,
}: FaqSectionProps) {
  const phraseStart = headline.indexOf(accentPhrase);
  return (
    <section id={id} aria-labelledby={headingId} className={className}>
      <ScrollReveal>
        <SectionHeading eyebrow={eyebrow} index={index} className="max-w-3xl">
          <span id={headingId}>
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
      {/* The closing hairline lives on the container: `last:` on the
          <details> would fire on every row (each is the sole child of
          its ScrollReveal wrapper) and double the dividers. */}
      <div className="mt-14 border-b border-border md:mt-20">
        {items.map((item, i) => (
          <ScrollReveal key={item.question} delay={120 + i * 80}>
            <details
              name={name}
              open={i === 0}
              className="group border-t border-border"
            >
              <summary className="flex cursor-pointer list-none items-baseline gap-5 py-6 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:gap-8 md:py-8 [&::-webkit-details-marker]:hidden">
                <span className="grow font-sans text-xl font-semibold tracking-tight text-foreground transition-colors duration-150 group-open:text-brand md:text-2xl">
                  {item.question}
                </span>
                <span className="flex shrink-0 self-center text-muted-foreground">
                  <PlusIcon />
                </span>
              </summary>
              <div className="pb-8 md:pb-10">
                <p className="max-w-prose text-base leading-relaxed text-foreground md:text-lg">
                  {item.answer}
                  {/* A closing link, as Home's "How much does it cost?"
                      ends on "See pricing." (#90). */}
                  {item.link !== undefined && (
                    <>
                      {" "}
                      <a href={item.link.href} className={INLINE_LINK_CLASS}>
                        {item.link.label}
                      </a>
                      .
                    </>
                  )}
                </p>
              </div>
            </details>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
