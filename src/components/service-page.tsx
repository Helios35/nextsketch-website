import { ArrowLink } from "@/components/arrow-link";
import { BrandWordmark } from "@/components/brand-wordmark";
import { Button } from "@/components/button";
import { CapabilityStrip } from "@/components/capability-strip";
import { FaqSection } from "@/components/faq-section";
import { ModalTrigger } from "@/components/modal-trigger";
import { OfferTab } from "@/components/offer-tab";
import { PageGlow } from "@/components/page-glow";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceProcess } from "@/components/service-process";
import { NAV } from "@/content/copy";
import { STEP_PAGE_COPY } from "@/content/step-pages";
import { stepCaption, stepOf } from "@/content/steps";
import type { AccentHeading, StepPageContent } from "@/lib/types";

/**
 * Content measure for the service routes (owner direction, 2026-08-30).
 *
 * The bands stay full-width and keep the binding gutter ladder
 * (`px-6 → sm:px-8 → lg:px-16`, §Layout); this centres their **content**
 * so every row stops at the same edge. `max-w-6xl` is the value
 * `<Container>` already uses, so no new measure is invented. It sits on
 * an inner wrapper rather than on the band itself because
 * `box-sizing: border-box` would otherwise subtract the gutters from the
 * measure and shrink the content at `lg:` by 128px.
 *
 * **The hero lockup is deliberately outside it.** It has to stay on the
 * viewport gutter, because the nav bar's wordmark is there and the two
 * must land in the same place across the 80px handoff. Centring it with
 * the content would reintroduce the jump the zero-height sticky wrapper
 * exists to prevent.
 */
const MEASURE = "mx-auto w-full max-w-6xl";

/** Shared measure for a block's supporting paragraph. */
const BODY_CLASS = "text-base leading-relaxed text-foreground md:text-lg";

/** The bands below the hero, as the boards pad them. */
const BAND_CLASS = "w-full px-6 pb-24 sm:px-8 sm:pb-28 lg:px-16 lg:pb-32";

/** The site's card recipe (§Surfaces), solid `card`: no footage here. */
const CARD_CLASS =
  "h-full rounded-xl border border-border bg-card p-6 transition-colors duration-150 hover:border-muted-foreground/50 md:p-8";

/**
 * A heading with its coral payoff phrase (docs/04-ux-spec.md
 * §Typography, decision-log #47), matched against the string verbatim:
 * an unmatched phrase renders the heading unaccented instead of
 * breaking it.
 */
function Accented({ text, phrase }: { text: string; phrase: string }) {
  const start = text.indexOf(phrase);
  if (start === -1) return text;
  return (
    <>
      {text.slice(0, start)}
      <span className="text-brand">{phrase}</span>
      {text.slice(start + phrase.length)}
    </>
  );
}

/**
 * A band's heading block, as every board draws it: the mono eyebrow,
 * the Playfair `<h2>` with its payoff phrase, and the body line under
 * it, revealed as one block.
 */
function BandHeading({
  id,
  heading,
  body,
}: {
  id: string;
  heading: AccentHeading;
  body: string;
}) {
  return (
    <ScrollReveal>
      <SectionHeading as="h2" eyebrow={heading.eyebrow} className="max-w-3xl">
        <span id={id}>
          <Accented text={heading.headline} phrase={heading.accentPhrase} />
        </span>
      </SectionHeading>
      <p className={`mt-6 max-w-2xl ${BODY_CLASS}`}>{body}</p>
    </ScrollReveal>
  );
}

/**
 * One card of "How the monthly works": a title, the list with the
 * system's coral diamonds (§Interaction vocabulary), and an optional
 * link under it. It was the agentic route's `OfferList` (#57, #77); the
 * offer tab came off with the offerings, since each board marks its step
 * once, on the ribbon.
 */
function ListCard({
  title,
  items,
  link,
  delay,
}: {
  title: string;
  items: readonly string[];
  link?: { label: string; href: string };
  delay: number;
}) {
  return (
    <ScrollReveal delay={delay} className="h-full">
      <div className={CARD_CLASS}>
        <h3 className="font-sans text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          {title}
        </h3>
        <ul className="mt-6 space-y-4">
          {items.map((item) => (
            <li key={item} className="flex gap-4">
              <span
                aria-hidden="true"
                className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-brand"
              />
              <span className="text-base leading-relaxed text-foreground">
                {item}
              </span>
            </li>
          ))}
        </ul>
        {link !== undefined && (
          <div className="mt-6">
            <ArrowLink href={link.href}>{link.label}</ArrowLink>
          </div>
        )}
      </div>
    </ScrollReveal>
  );
}

/**
 * A step page, whole: decision-log **#88** (V4 unit 05). The three step
 * routes (call O1, `STEP_ROUTES`) are this component plus their own
 * metadata; the routes are thin for the reason `/pricing` is thin. It
 * was the two offering pages' layout (#30, #53), **extended rather than
 * forked**: the hero, the ribbon, the section headings, the card recipe,
 * the buttons and the close are the ones those pages had.
 *
 * **The order is each step's V4 board:** hero (the ribbon, the eyebrow
 * naming the step, the headline, lead line and intro, the step's button
 * and Pricing) → Step 2 only, "Who it's for" (a heading and a paragraph,
 * no cards) → the examples in words → "How the monthly works" (the
 * step's price, call O2, #89) → "How we work" (four cards, each page its
 * own) → the questions (`FaqSection`, unit 04's pattern, #87) → the
 * close, "Book a 20-minute call".
 *
 * **What each page varies** is its content alone (`STEP_PAGES`): the
 * ribbon's labels, the words, the cards (Step 3's carry a way-in tag and
 * an "Examples" line), the examples grid (three across from `lg:` on
 * Steps 1 and 3, two on Step 2's four), whether "See them working"
 * closes the examples (Steps 1 and 3), the link under "After" ("See
 * Step 2", "See Step 3", "See pricing"), the questions and the close's
 * heading.
 *
 * **What left with #88:** the level section (#69, sprint decision D8),
 * the anchored example-job and way-in rows with their diagrams (#57,
 * #60; the diagrams return reworked on Home in V4 unit 07), the product
 * blocks (#30, #53) and the agentic lists (#57, #77). Their content and
 * components stay on disk, dormant.
 *
 * **Colour.** Coral is the emphasis (#47): the payoff phrases, the list
 * and tag diamonds, the text links, the Map aside. The step's own colour
 * marks the page once, as the tab on the ribbon's top hairline
 * (`OfferTab` with `step`, #80), beside the eyebrow that names the step,
 * so colour never says which step it is alone.
 *
 * **The wordmark handoff is `/pricing`'s, reproduced exactly.** A page
 * with no hero video has to render its own above-the-fold lockup,
 * because `site-nav.tsx` renders an empty slot until 80px of scroll so
 * the two never double up. The zero-height `sticky top-0` wrapper is
 * **load-bearing and must not be simplified**: `h-0` keeps it out of the
 * flow so the lockup still paints at the hero's exact 24px offset, and
 * `sticky` pins it for the intro band's full height. A plain `absolute`
 * copy scrolls out at 52px while the nav's does not arrive until 80px,
 * leaving a 28px window with no logo anywhere on screen. Pure CSS, so
 * no-JS behaves the same. It must stay the section's **first child with
 * no top padding above it**; the padding lives on the content block, or
 * the lockup starts 128px low. The gutter padding sits on the anchor,
 * not the `<header>`, so the lockup keeps that 24px offset while the hit
 * area clears the binding 44px minimum. It links to `NAV.home`,
 * reachable because the fixed bar is `pointer-events-none` except on its
 * own controls (#26).
 *
 * **No footage is mounted**, so where a card surface is used it is
 * **solid `card`** rather than §Surfaces' translucent-plus-blur, and
 * headings carry **no text shadow** (they sit on plain `background`,
 * where §Typography bans it). The dotted page glow (#68) shows through
 * the transparent bands (D16).
 *
 * **Every href is root-relative.** "See them working" is
 * `sectionHref("what-we-do")` (`/#what-we-do`), which opens Home at the
 * top until V4 unit 07 adds the section; the step links read
 * `STEP_ROUTES`.
 *
 * **Conversion goes through the existing seam.** The hero's button and
 * the close are `<ModalTrigger>` at the `inverse` advance variant: the
 * hero's picks the page's step (#82), the close's picks none (D10).
 *
 * **Motion is the shipped vocabulary and nothing else** (§Motion: CSS
 * keyframes only, `motion-safe:` gated, reduced-motion parity). The hero
 * entrance is the load-time `rise-in` stagger (0 / 120 / 200ms); the
 * bands below reveal on scroll through `ScrollReveal` at the list rhythm
 * (120 + i·80ms). No keyframe was added.
 *
 * Server component throughout. The buttons bring their own client
 * boundary, so the pages prerender to static HTML.
 */
export function ServicePage({ page }: { page: StepPageContent }) {
  const step = stepOf(page.step);

  return (
    <>
      {/* The viewport-fixed page glow (#35, #68). The section and band
          backgrounds below are transparent so it shows through: the
          page's ground is the layout's `background`. */}
      <PageGlow />
      <section
        aria-labelledby="service-headline"
        className="relative flex w-full flex-col"
      >
        {/* Load-bearing. See the doc block: do not flatten the h-0
            sticky wrapper, and do not add padding above it. */}
        <div className="sticky top-0 z-10 h-0">
          <header>
            <a
              href={NAV.home}
              className="pointer-events-auto inline-flex px-6 py-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:px-8 lg:px-16"
            >
              <BrandWordmark className="h-7 w-auto" />
            </a>
          </header>
        </div>
        {/* The ribbon: the landing hero's strip (`CapabilityStrip`), on
            the page measure, not full-bleed (owner direction,
            2026-08-31), with the board's six labels. Six labels fill a
            copy, so the strip's default four copies cover the loop. */}
        <div className="mt-24 w-full px-6 motion-safe:animate-rise-in sm:mt-28 sm:px-8 lg:mt-32 lg:px-16">
          {/* `relative` holds the step's tab (#80) on the ribbon's top
              hairline, at the left edge the heading below starts on:
              the page's one mark of the step's colour. */}
          <div className={`relative ${MEASURE}`}>
            <CapabilityStrip items={page.strip} label={STEP_PAGE_COPY.stripLabel} />
            <OfferTab step={page.step} className="left-0" />
          </div>
        </div>
        <div className="w-full px-6 pt-16 pb-16 sm:px-8 sm:pt-20 lg:px-16 lg:pt-24 lg:pb-20">
          <div className={MEASURE}>
            <SectionHeading
              as="h1"
              eyebrow={stepCaption(page.step)}
              className="motion-safe:animate-rise-in"
            >
              <span id="service-headline">
                <Accented text={page.headline} phrase={page.accentPhrase} />
              </span>
            </SectionHeading>
            {/* The lead line: what the step is, a step above the body
                in weight and size. */}
            <p
              className="mt-8 max-w-2xl text-lg leading-relaxed font-medium text-foreground motion-safe:animate-rise-in md:text-xl"
              style={{ animationDelay: "120ms" }}
            >
              {page.leadLine}
            </p>
            <p
              className={`mt-4 max-w-2xl motion-safe:animate-rise-in ${BODY_CLASS}`}
              style={{ animationDelay: "120ms" }}
            >
              {page.intro}
            </p>
            {/* The step's button, then Pricing: the shared `<Button>` at
                `ghost`, reading `NAV.featured` as the nav bar's Pricing
                button does, so label and href cannot drift (#26). */}
            <div
              className="mt-10 flex flex-wrap items-center gap-3 motion-safe:animate-rise-in"
              style={{ animationDelay: "200ms" }}
            >
              <ModalTrigger variant="inverse" arrow step={page.step}>
                {step.cta}
              </ModalTrigger>
              <Button variant="ghost" href={NAV.featured.href}>
                {NAV.featured.label}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Step 2's "Who it's for": a heading and a paragraph, no cards. */}
      {page.who !== undefined && (
        <section aria-labelledby="who-heading" className={BAND_CLASS}>
          <div className={MEASURE}>
            <BandHeading id="who-heading" heading={page.who} body={page.who.body} />
          </div>
        </section>
      )}

      {/* The examples, in words. */}
      <section aria-labelledby="covers-heading" className={BAND_CLASS}>
        <div className={MEASURE}>
          <BandHeading
            id="covers-heading"
            heading={page.covers}
            body={page.covers.intro}
          />
          <ul
            className={`mt-10 grid gap-4 md:mt-12 md:grid-cols-2 ${page.covers.columns === 3 ? "lg:grid-cols-3" : ""}`}
          >
            {page.covers.cards.map((card, i) => (
              <li key={card.name}>
                <ScrollReveal delay={120 + i * 80} className="h-full">
                  <div className={CARD_CLASS}>
                    <p className="flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.14em] uppercase text-muted-foreground">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rotate-45 bg-brand"
                      />
                      {card.tag}
                    </p>
                    <h3 className="mt-5 font-sans text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                      {card.name}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-foreground md:text-lg">
                      {card.description}
                    </p>
                    {card.examples !== undefined && (
                      <>
                        <p className="mt-6 font-mono text-[0.7rem] tracking-[0.14em] uppercase text-muted-foreground">
                          {STEP_PAGE_COPY.examplesLabel}
                        </p>
                        <p className="mt-2 text-base leading-relaxed text-foreground">
                          {card.examples}
                        </p>
                      </>
                    )}
                  </div>
                </ScrollReveal>
              </li>
            ))}
          </ul>
          {page.covers.seeThemWorking && (
            <ScrollReveal delay={120} className="mt-8">
              <ArrowLink href={STEP_PAGE_COPY.seeThemWorking.href}>
                {STEP_PAGE_COPY.seeThemWorking.label}
              </ArrowLink>
            </ScrollReveal>
          )}
        </div>
      </section>

      {/* How the monthly works: the step's price (call O2, #89) in the
          first card, what the client keeps and the next step in the
          second. The first card's title is the step's price label. */}
      <section aria-labelledby="monthly-heading" className={BAND_CLASS}>
        <div className={MEASURE}>
          <BandHeading
            id="monthly-heading"
            heading={{ ...page.monthly, eyebrow: STEP_PAGE_COPY.monthly.eyebrow }}
            body={STEP_PAGE_COPY.monthly.intro}
          />
          <div className="mt-10 grid gap-4 md:mt-12 md:grid-cols-2">
            <ListCard title={step.priceLabel} items={page.monthly.during} delay={120} />
            <ListCard
              title={page.monthly.afterLabel}
              items={page.monthly.after}
              link={page.monthly.link}
              delay={200}
            />
          </div>
        </div>
      </section>

      <ServiceProcess
        eyebrow={STEP_PAGE_COPY.process.eyebrow}
        headline={page.process.headline}
        accentPhrase={page.process.accentPhrase}
        phases={page.process.phases}
        annotation={STEP_PAGE_COPY.process.annotation}
      />

      {/* The questions: unit 04's pattern (#87), on the page measure. The
          band pads and centres; `FaqSection` is the section inside it. */}
      <div className={BAND_CLASS}>
        <div className={MEASURE}>
          <FaqSection
            headingId="service-faq-headline"
            eyebrow={STEP_PAGE_COPY.questions.eyebrow}
            headline={STEP_PAGE_COPY.questions.headline}
            accentPhrase={STEP_PAGE_COPY.questions.accentPhrase}
            items={page.questions}
            name={`step${page.step}-faq`}
          />
        </div>
      </div>

      <section
        aria-labelledby="service-close-headline"
        className="w-full px-6 pb-28 sm:px-8 sm:pb-32 lg:px-16 lg:pb-44"
      >
        <div className={MEASURE}>
          <ScrollReveal>
            <SectionHeading
              as="h2"
              eyebrow={STEP_PAGE_COPY.close.eyebrow}
              className="max-w-3xl"
            >
              <span id="service-close-headline">
                <Accented text={page.close.headline} phrase={page.close.accentPhrase} />
              </span>
            </SectionHeading>
          </ScrollReveal>
          {/* "Book a 20-minute call" opens the form with no step picked
              (D10), and nothing sits beside it. */}
          <ScrollReveal delay={120} className="mt-10">
            <ModalTrigger variant="inverse" arrow>
              {STEP_PAGE_COPY.close.cta}
            </ModalTrigger>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
