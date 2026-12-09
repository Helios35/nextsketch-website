import type { Metadata } from "next";
import { BrandWordmark } from "@/components/brand-wordmark";
import { FaqSection } from "@/components/faq-section";
import { PageGlow } from "@/components/page-glow";
import { PricingTiers } from "@/components/pricing-tiers";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { NAV } from "@/content/copy";
import { PRICING, PRICING_QUESTIONS } from "@/content/pricing";

export const metadata: Metadata = {
  title: PRICING.title,
  description: PRICING.description,
};

/**
 * The promise the page exists to make takes the coral payoff treatment
 * (docs/04-ux-spec.md §Typography: at most a couple of `brand` words
 * inside a linen display heading, decision-log #47). The phrase lives
 * in src/content beside the headline it is matched against (build-note
 * 34, check 11); the heading degrades to unaccented if the two stop
 * matching.
 */
const ACCENT_PHRASE = PRICING.accentPhrase;

/**
 * `/pricing` — the site's first standalone route (decision-log #23,
 * 2026-08-25), carrying the tiers (**#25**; three since **#85**, one per
 * step, with the pricing questions under them; two from **#56**, one per
 * offering). Pricing was owed
 * as a *section* under #16; the owner superseded that with a nav item
 * plus a separate page. A static route is not a backend, so #8 still
 * holds: `/api/qualify` remains the entire server-side footprint, and
 * **this page takes no payment and sells nothing directly. It
 * qualifies.**
 *
 * Nav and footer mount here rather than in `src/app/layout.tsx`, the
 * same way `page.tsx` does it, so the 404 keeps its own bare surface
 * (dark since decision-log #47; it was the one light paper page
 * before). `QualificationModalProvider` is already in the layout, so
 * every tier CTA reaches the modal without a second provider.
 *
 * No footage is mounted: the site's only video is the home page hero's
 * loop (decision-log #46).
 *
 * **The wordmark (Unit 22, unchanged).** The home page's above-the-fold
 * lockup belongs to the hero, not the nav — `site-nav.tsx` renders an
 * empty slot until 80px of scroll so the two never double up. This page
 * has no hero, so it renders that lockup itself, on the same gutter
 * ladder at the same `h-7` size, and the nav's takes over at the same
 * threshold exactly as on `/`. The nav is untouched and stays
 * route-agnostic.
 *
 * The zero-height sticky wrapper is load-bearing and predates the
 * tiers. The hero's lockup was `absolute` inside a stage sticky across
 * 160vh of runway (retired by #46, build-note 32), so it held the top
 * of the viewport long past the 80px handoff. Reproduced as a plain
 * `absolute` here, it would scroll
 * out at 52px while the nav's does not arrive until 80px — a 28px
 * window with no logo on screen. `h-0` keeps the wrapper out of the
 * flow (the lockup still paints at the hero's exact 24px offset) and
 * sticky pins it for the intro band's full height, so the handoff is
 * covered. Pure CSS, so no-JS behaves the same. It must stay the
 * section's **first child with no top padding above it** — the padding
 * lives on the content block, or the lockup would start 128px low.
 *
 * **It is a link** to `NAV.home` (`/#top`), so the lockup returns the
 * visitor to the top of the home page from anywhere on this page
 * (owner direction, 2026-08-25). Unit 22 shipped it un-linked because
 * the fixed bar spans the top band at `z-40` and swallowed every click
 * on it; `site-nav.tsx` is now `pointer-events-none` except on its own
 * controls, so the link underneath is reachable. Past 80px the bar's
 * own wordmark takes over and answers the same click.
 *
 * The gutter padding lives on the anchor, not the `<header>`, for two
 * reasons at once: the lockup still paints at the hero's exact 24px
 * offset, and the hit area becomes 76px tall, clearing the binding
 * 44px minimum that wrapping the bare 28px mark would have missed.
 *
 * Server component throughout — the tier CTAs are the only interactive
 * parts and bring their own client boundary. The intro entrance is the
 * hero's load-time `rise-in` (motion-safe, reduced-motion parity), not
 * a scroll trigger, because this content is above the fold on arrival.
 */
export default function Pricing() {
  const headline = PRICING.headline;
  const phraseStart = headline.indexOf(ACCENT_PHRASE);

  return (
    <>
      {/* The viewport-fixed coral glow (#35, recoloured by #47). The
          section and band backgrounds below are transparent so it shows
          through: the page's ground is the layout's `background`. */}
      <PageGlow />
      <SiteNav />
      <main className="grow">
        <section
          aria-labelledby="pricing-headline"
          className="relative flex w-full flex-col"
        >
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
          <div className="w-full px-6 pt-32 pb-16 sm:px-8 sm:pt-40 lg:px-16 lg:pt-48 lg:pb-20">
            <SectionHeading
              as="h1"
              eyebrow={PRICING.eyebrow}
              className="motion-safe:animate-rise-in"
            >
              <span id="pricing-headline">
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
            <p
              className="mt-8 max-w-2xl text-base leading-relaxed text-foreground motion-safe:animate-rise-in md:text-lg"
              style={{ animationDelay: "120ms" }}
            >
              {PRICING.intro}
            </p>
            {/* The board's line under the intro (#85), in `foreground` at
                medium weight behind the system's coral list marker
                (decision-log #47), where the term sat until #85: each card
                now states its own term, so the commitment is still on the
                page, once per step. */}
            <p
              className="mt-6 flex max-w-2xl gap-3 text-base leading-relaxed text-foreground motion-safe:animate-rise-in"
              style={{ animationDelay: "200ms" }}
            >
              <span
                aria-hidden="true"
                className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-brand"
              />
              <span className="font-medium">{PRICING.ladder}</span>
            </p>
          </div>
        </section>
        <PricingTiers />
        {/* The pricing questions (#85), on the shared questions pattern
            the step pages and Home reuse (V4 units 05 and 06). */}
        <FaqSection
          headingId="pricing-faq-headline"
          eyebrow={PRICING_QUESTIONS.eyebrow}
          headline={PRICING_QUESTIONS.headline}
          accentPhrase={PRICING_QUESTIONS.accentPhrase}
          items={PRICING_QUESTIONS.items}
          name="pricing-faq"
          className="w-full px-6 pb-24 sm:px-8 lg:px-16 lg:pb-32"
        />
      </main>
      <SiteFooter />
    </>
  );
}
