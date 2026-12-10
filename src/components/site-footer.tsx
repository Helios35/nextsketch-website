import { BrandWordmark } from "@/components/brand-wordmark";
import { SocialIcon } from "@/components/social-icon";
import { FOOTER, NAV, SITE } from "@/content/copy";

/**
 * Site footer per docs/03-site-architecture.md §Navigation: the same
 * items as the nav, the legal line (casing per Taxonomy §8), and
 * the social links (set + real URLs per FOOTER.socials in
 * src/content/copy.ts).
 *
 * It maps the same `NAV.items` the nav does, which is why the Pricing
 * item and the root-relative hrefs land here for free (decision-log
 * #23/#24), and since #97 (V4 unit 12) FAQ and Guides too: the seven
 * links, in the menu's order — the array is the single source, and a footer that
 * derived its own `#${id}` would have silently grown a dead link the
 * moment one item became a route. The wordmark's target moves to
 * `NAV.home` for the same reason: from `/pricing`, a bare `#top`
 * means `/pricing#top`, which is nothing.
 *
 * The mailto centerpiece was dropped here (owner direction
 * 2026-08-04). Business Rules 2.6 is unaffected: it binds the escape
 * hatch to the modal — every step, the off-ramp, the success screen —
 * and makes the footer instance conditional ("in a site footer if one
 * ever ships"). The modal carries it from src/content/modal.ts.
 *
 * Dark re-skin (Redesign Unit 02, docs/04-ux-spec.md v3.0): the
 * shared <Container> gives way to the full-width band on the hero
 * gutter rhythm (px-6 / sm:px-8 / lg:px-16) with the section-opening
 * top hairline; anchors and socials take the mono micro-label voice.
 * All hovers are the 150ms micro-transition, `muted-foreground` to
 * `foreground`; the one hairline is the `border` token, on the
 * `background` ground (decision-log #47). Server component, no
 * interactivity beyond plain anchors.
 *
 * Layout restructured (owner-supplied reference, 2026-08-04) — the
 * reference contributed structure only; every token, face and hover
 * here is still the system's:
 * - Identity band: brand lockup left, socials right, md:items-start.
 *   The socials move up out of the legal row, which is what gives the
 *   band a right-hand anchor and the closing row its calm.
 * - Closing band: a 10-column grid on lg — legal line held in the
 *   left three columns, section anchors right-aligned across the
 *   remaining seven. Below lg the grid collapses to normal flow.
 *   The reference stacks a second right-hand row for legal links;
 *   this site has no privacy/terms pages, so that row is absent
 *   rather than filled with links that would 404.
 *
 * Both grid children carry an explicit lg:row-1 — placing only the
 * columns would let sparse auto-placement push the legal line onto a
 * second row, since the anchors claim the cursor first.
 */
export function SiteFooter() {
  const year = new Date().getFullYear();

  /** Mono micro-label treatment — the section anchors. */
  const anchorLink =
    "inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

  /**
   * Icon-only socials: same `muted-foreground` to `foreground` as the
   * anchors, but a square 44px target since there is no label to give
   * it width.
   */
  const socialLink =
    "inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

  return (
    <footer className="bg-background text-foreground">
      <div className="px-6 py-16 sm:px-8 md:py-20 lg:px-16">
        <div className="md:flex md:items-start md:justify-between">
          <a
            href={NAV.home}
            className="inline-flex min-h-11 items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <BrandWordmark className="h-7 w-auto" />
          </a>
          {/* -mx-3 cancels the icons' own 12px of target padding so the
              first and last glyphs sit optically on the gutters the
              lockup and the legal line align to. */}
          <ul className="-mx-3 mt-2 flex flex-wrap items-center gap-y-1 md:mt-0">
            {FOOTER.socials.map(({ label, href }) => (
              <li key={label}>
                <a href={href} aria-label={label} className={socialLink}>
                  <SocialIcon label={label} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-8 border-t border-border pt-8 lg:grid lg:grid-cols-10 lg:items-center">
          <nav aria-label={FOOTER.label} className="lg:col-[4/11] lg:row-1">
            <ul className="flex flex-wrap items-center gap-x-8 gap-y-1 lg:justify-end">
              {NAV.items.map(({ href, label }) => (
                <li key={href}>
                  <a href={href} className={anchorLink}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {/* `muted-foreground` (the mono-caption step, 5.4:1 on
              `background`): the legal line is real text and must clear
              WCAG AA, and there is no dimmer legal text step. */}
          <p className="mt-6 font-mono text-xs tracking-[0.14em] text-muted-foreground lg:col-[1/4] lg:row-1 lg:mt-0">
            © {year} {SITE.legalName}
          </p>
        </div>
      </div>
    </footer>
  );
}
