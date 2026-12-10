import { BrandWordmark } from "@/components/brand-wordmark";
import { CapabilityStrip } from "@/components/capability-strip";
import { HeroLoop } from "@/components/hero-loop";
import { ModalTrigger } from "@/components/modal-trigger";
import { ProofBand } from "@/components/proof-band";
import { LANDING } from "@/content/copy";

/**
 * Landing hero (#top) — the single-page site. A faithful re-skin of
 * the supplied template Hero (bottom-anchored, items-start; full-bleed
 * band under a light overlay; an upper capability strip, then a
 * two-column headline / supporting-line row), mapped to NextSketch
 * brand: the template's lime accent became the brand accent token
 * (coral since decision-log #47), copy comes from @/content LANDING, and the fake team-avatar stack +
 * invented revenue stats are dropped (Brand Philosophy §10 — no social
 * proof; NextSketch is one person). The template's stats marquee is
 * repurposed into the capability strip sanctioned by UX spec §Motion
 * inventory (the four canonical services, no numbers).
 *
 * The band is owner-supplied footage (Unit 03 replaced the interim
 * Unsplash still). Since decision-log #46 (2026-10-05) it is one silent
 * loop that plays on its own (<HeroLoop>) and ignores scroll: the
 * 260vh scroll runway and the sticky stage that existed only to give
 * the old scrubbed orbit room are gone, so the hero is one screen tall
 * and the first scroll moves straight into the proof band and Manifesto
 * (into Work until #78 took that band off). Composition, overlays,
 * header block, strip and copy are unchanged by that swap. #50
 * (2026-10-14) swapped the footage for the fin-palette sketch loop and
 * made it dissolve into the page on every edge (<HeroLoop>).
 *
 * Type and colour follow the fin dark theme (#47): the headline is
 * Playfair Display in linen with the payoff words in coral, and the
 * supporting line is the one sanctioned italic, Playfair italic in
 * coral. Over the footage, and only here, text and the logo carry the
 * over-video shadow tokens.
 *
 * **V4 (decision-log #90, V4 unit 06):** the V4 Home board's lines
 * (`LANDING`), the strip names the three steps, the button reads "Book
 * a 20-minute call" and opens the call form with no step picked, and
 * **the trust strip sits at the foot of the stage** (`ProofBand` with
 * `inHero`), so it is on the first screen. The gap from the headline
 * row to the strip, and from the strip to the stage's foot, are the
 * board's (its hero's bottom padding plus the band's 2rem). The footage,
 * the scrim, the header block, the strip and the layout are unchanged.
 *
 * Server component; the interactive pieces are the CTA, the shared
 * <ModalTrigger> at Button's `large` size (it replaced the hand-rolled
 * HeroCta, which drew the same button; build-note 34), which opens the
 * qualification modal, and the decorative <HeroLoop> footage.
 */

/**
 * The coral payoff, matched against the headline verbatim (#90; it was
 * a word set until then). Unmatched, the headline renders unaccented.
 */
const ACCENT_START = LANDING.headline.indexOf(LANDING.accentPhrase);

export function Hero() {
  const { headline, accentPhrase } = LANDING;

  return (
    <section aria-labelledby="hero-headline" className="relative">
      {/* The stage: one viewport of hero content, bottom-anchored. It
          was sticky across the scrub runway until #46; `relative` keeps
          it the containing block for the absolute footage and header.
          `pt-19` (76px, exactly the absolute header block's height) is a
          guard, not spacing: the content is bottom-anchored, so it does
          nothing while the copy fits the screen. When it does not (the
          #51 headline runs to seven lines at 1024x768), the stage grows
          and the strip stops below the logo instead of sliding under it. */}
      <div className="relative flex min-h-dvh w-full flex-col items-start justify-end gap-8 overflow-hidden pt-19">
        {/* Looping footage under the image-band treatment (background/25
            overlay + bottom scrim) so the linen headline stays legible. */}
        <HeroLoop
          src={LANDING.backgroundVideo}
          poster={LANDING.backgroundPoster}
        />

        {/* Wordmark — confident restraint, no nav. The brand lockup
            carries the same legibility treatment the text wordmark had
            over the footage, as a drop-shadow (text-shadow does not
            reach SVG fills). */}
        <header className="absolute top-0 left-0 z-10 px-6 py-6 sm:px-8 lg:px-16">
          <BrandWordmark className="h-7 w-auto drop-shadow-over-video" />
        </header>

        {/* Capability strip — the template's stats marquee, repurposed.
            Slow, pauses on hover, motion-safe so reduced-motion users get
            a static strip. */}
        <div className="relative z-10 w-full max-w-4xl px-6 sm:px-8 lg:px-16 motion-safe:animate-rise-in">
          <CapabilityStrip
            items={LANDING.capabilities}
            label={LANDING.capabilitiesLabel}
          />
        </div>

        {/* Headline + CTA (left) | coral-italic supporting line (right). */}
        <div className="relative z-10 w-full px-6 pb-8 sm:px-8 lg:px-16">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end">
            <div className="w-full space-y-6 sm:w-1/2">
              <h1
                id="hero-headline"
                className="font-serif text-4xl leading-[1.08] font-bold tracking-tight text-foreground text-shadow-over-video sm:text-5xl md:text-6xl lg:text-7xl"
              >
                {ACCENT_START === -1 ? (
                  headline
                ) : (
                  <>
                    {headline.slice(0, ACCENT_START)}
                    <span className="text-brand">{accentPhrase}</span>
                    {headline.slice(ACCENT_START + accentPhrase.length)}
                  </>
                )}
              </h1>
              <div
                className="motion-safe:animate-rise-in"
                style={{ animationDelay: "120ms" }}
              >
                <ModalTrigger arrow size="large">
                  {LANDING.cta}
                </ModalTrigger>
              </div>
            </div>
            <div className="w-full sm:w-1/2">
              <p
                className="font-serif text-base text-brand italic text-shadow-over-video motion-safe:animate-rise-in sm:text-right md:text-2xl"
                style={{ animationDelay: "200ms" }}
              >
                {LANDING.supportingLine}
              </p>
              {/* The audience line (#58), under the supporting line in
                  the same column. The column is bottom-anchored and far
                  shorter than the headline column from `sm:` up, so the
                  line adds no height there; it takes the over-video
                  text shadow like every text over the footage, and it is
                  linen, not muted, because the footage behind it moves. */}
              <p
                className="mt-3 text-sm leading-relaxed text-foreground text-shadow-over-video motion-safe:animate-rise-in sm:text-right md:text-base"
                style={{ animationDelay: "200ms" }}
              >
                {LANDING.audienceLine}
              </p>
            </div>
          </div>
          {/* The trust strip (#58), in the hero since #90. The margin is
              the board's gap: the hero's old bottom padding (4rem, 6rem
              from `sm:`, 7rem from `lg:`) plus the band's 2rem; the
              block's `pb-8` is the band's own 2rem below it. */}
          <div className="mt-24 sm:mt-32 lg:mt-36">
            <ProofBand inHero />
          </div>
        </div>
      </div>
    </section>
  );
}
