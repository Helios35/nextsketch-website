import { stepOf } from "@/content/steps";
import { ROUTES, serviceRoute } from "@/lib/types";
import type { Service, ServiceSlug, StepNumber } from "@/lib/types";

/**
 * The two offerings — decision-log **#53** (2026-10-15). Agentic System
 * Integration leads; AI Product Development follows. Names, slugs and
 * payload values per docs/06-taxonomy.md §1. Every rendered string here
 * is owner copy from the two-offerings brief (2026-10-15), shipped
 * verbatim.
 *
 * **What retired.** The four services of #27 (New Product, Product
 * Completion, Product Support, Agentic System) and the two agentic
 * depths of #29 (AI Workflow Integration, Internal Tool) leave every
 * surface a visitor can read. Product Completion and Product Support
 * fold into AI Product Development as ways in, and keep their blocks
 * and anchors on `/services/product`. Internal Tool comes off the site
 * because NextSketch is building an installable product of its own:
 * the waitlist band below is where it shows.
 *
 * **What did not move.** Routes, the `/services/product` anchors and
 * the stored payload values (`new_product`, `rescue`, `agentic`,
 * `partnership`): no lead data migrates and no old link 404s. An
 * offering's slug is its page's slug (`agentic-system`, `product`), so a
 * display name no longer mirrors its slug word for word.
 *
 * Decision-log #19 (no em dashes in rendered site copy) binds every
 * string here; the doc blocks are exempt.
 *
 * **Replaced (#79, V4).** The three steps in `src/content/steps.ts`
 * replaced the two offerings, surface by surface (V4 units 02 to 06).
 * **Since V4 unit 06 (#90) nothing live reads the offerings**: Home's
 * What we build cards are the steps. `SERVICES`, `SERVICE_NEED`,
 * `SERVICE_PAGE_HREF`, `SERVICES_CTA` and `PRICES` stay on disk unused,
 * the way retired data does here; unit 13 checks nothing live reads them.
 * What we build's heading and intro (below) are live.
 */

/**
 * Section eyebrow. Drafted in Redesign Unit 02; the two-offerings brief
 * (2026-10-15) carries it as owner copy, so it is no longer DRAFT.
 */
export const SERVICES_EYEBROW = "What we build";

/**
 * The V4 Home board's What we build heading (#90), word for word. It
 * replaces #53's "Agentic systems and AI products, built for how your
 * business actually works."
 */
export const SERVICES_HEADLINE = "Start small. Grow when it pays off.";

/**
 * The headline's coral payoff phrase (docs/04-ux-spec.md §Typography),
 * matched against `SERVICES_HEADLINE` verbatim. Edit the two together.
 * Moved here from services-section.tsx (build-note 34).
 */
export const SERVICES_ACCENT_PHRASE = "pays off";

/**
 * The intro under the heading, and the link that closes it ("See
 * pricing."), the V4 Home board's (#90). The link reads `/pricing`.
 */
export const SERVICES_INTRO = {
  text: "Three steps. Most clients start with Step 1, and you can start at any step. Every one begins with a map of how your work runs.",
  link: { label: "See pricing", href: ROUTES.pricing },
} as const;

/**
 * DORMANT since #90 (V4 unit 06): each step card carries its step's own
 * button (`STEPS`' `cta`, Rule 3.1, #81).
 *
 * Per-card CTA (owner direction 2026-08-04): opens the qualification
 * modal with that card's offering preselected. Owner first asked for
 * the generic read-on phrasing that Rule 3.2 bans by name (the gate
 * scans this directory, so it is not repeated here); owner picked this
 * replacement from the Rule 3.1 required set. It is the set member
 * unused elsewhere, so it does not dilute the hero's primary CTA.
 */
export const SERVICES_CTA = "Build With Us";

/**
 * The published figures, once (#53, #56). Since #73 only `/pricing`
 * shows them ("per month"); the home cards and the service routes carry
 * no price. `src/content/pricing.ts` composes its strings from these, so
 * a price change is still one edit here.
 *
 * **One figure per offering since #77** (2026-11-13): a monthly rate
 * while we work, two months minimum, nothing upfront. The agentic
 * offering's $3,998 upfront and the product's $4,998 support rate are
 * gone; ongoing work after the build is priced separately and has no
 * figure anywhere. The product's $9,998 is #75's build rate, unchanged.
 *
 * **Read from the steps since #79** (V4 unit 01). The three steps'
 * prices live once, in `src/content/steps.ts`. The two figures these
 * tiers show are now Step 2's ($2,998) and Step 3's ($9,998), so they
 * are read from there and no price is written twice. That is a shared
 * figure, not a claim that an offering is a step. This map is the old
 * offerings' data and retires with its last reader, `/pricing`'s two
 * tiers, which unit 04 replaces with the three steps.
 *
 * **DORMANT since #85** (V4 unit 04): `/pricing` reads `STEPS`, so
 * nothing reads this map. It stays on disk, like the rest of the old
 * offer data, until V4 unit 13 checks nothing live reads it.
 */
export const PRICES = {
  "agentic-system": { monthly: stepOf(2).price },
  product: { monthly: stepOf(3).price },
} as const satisfies Record<ServiceSlug, { monthly: string }>;

/**
 * Offering slug -> the step its CTAs pick in the call form (decision-log
 * #82, V4). The name is the old one ("need": the quick door's "What do
 * you need?" until #82); the value is now a `StepNumber`.
 *
 * **Both offerings pick Step 3, Agentic Systems** (Nate's call, V4
 * unit 02): both old service routes redirect to Step 3 since unit 05
 * (#88), where building and finishing products now live (call O1, O4).
 * The home cards read this map (the old routes' blocks did until #88),
 * so they agree with the redirect. It retires with its last reader in
 * V4 unit 06.
 */
export const SERVICE_NEED: Record<ServiceSlug, StepNumber> = {
  "agentic-system": 3,
  product: 3,
};

/**
 * Offering slug -> the route its card opens (decision-log **#30**,
 * corrected 2026-08-30): **every card opens its route at the top**, on
 * the hero. Since #53 an offering's slug is its page's slug, so this is
 * `serviceRoute` applied to each; it stays a total map over
 * `ServiceSlug`, so a new offering without a destination fails
 * typecheck instead of shipping a card that goes nowhere.
 *
 * The block anchors still work for a shared or bookmarked link, and
 * `serviceBlockHref` remains the only typo-proof way to build one.
 *
 * **Since #88 (V4 unit 05) both routes redirect for good to Step 3**, so
 * both home cards land on `/services/agentic-systems` through the
 * redirect until V4 unit 06 replaces the cards. Left as it is, because
 * unit 05 doesn't touch Home.
 */
export const SERVICE_PAGE_HREF: Record<ServiceSlug, string> = {
  "agentic-system": serviceRoute("agentic-system"),
  product: serviceRoute("product"),
};

/**
 * The two cards, in owner order (#53). `examples` is the agentic
 * page's four example jobs (#57): the page's blocks and ribbon read
 * them from here. The card no longer lists them (#74).
 */
export const SERVICES = [
  {
    slug: "agentic-system",
    name: "Agentic System Integration",
    subtitle: "AI automation for the work you already do",
    description:
      "We plug AI agents into the work your team already does (emails, reports, moving tasks along) and keep them running and improving every month.",
    examples: [
      "Email triage",
      "Weekly reporting",
      "Quoting and intake",
      "Document and data entry",
    ],
  },
  {
    slug: "product",
    name: "AI Product Development",
    subtitle: "New software with AI agents built in",
    description:
      "We build your product from scratch in 6 to 8 weeks, or finish one someone else started, with AI agents built in, and we stay on as your product team.",
  },
] as const satisfies readonly Service[];

/**
 * The waitlist band inside Services, under the cards (decision-log
 * **#58**). Owner copy, 2026-10-15. The product it names is the
 * installable tool that took Internal Tool's place (#53).
 *
 * "Join the Waitlist" is a **non-conversion carve-out from Rule 3.1**,
 * the way the off-ramp's "Stay in Touch" was until it retired (#65): it asks for interest in a
 * product that does not exist yet, so a conversion CTA would promise
 * the wrong thing. The capture runs through the modal's seam and guards
 * (Rules 2.4, 2.8) to HubSpot's "Website Waitlist" form under its own
 * Lead form value, `website_waitlist` (#101), with no email to the
 * visitor (the on-page confirmation is the whole acknowledgement; the
 * success line's "when it's ready" is a later promise, not an email
 * now).
 *
 * **`failure` is the band's own Rule 2.7 fallback** (owner copy,
 * 2026-10-15), not the modal's: the modal's speaks of "your answers",
 * and the band asks for one email. `subject` heads the escape-hatch
 * mailto, which carries the email in its body.
 */
export const SERVICES_WAITLIST = {
  eyebrow: "Coming soon",
  line: "An AI tool you install in your business. Join the waitlist and we'll tell you when it's ready.",
  fieldLabel: "Your email",
  submit: "Join the Waitlist",
  success: "You're on the list. We'll email you when it's ready.",
  failure: {
    headline: "That didn't go through.",
    body: "Something failed on our end, not yours. Email us and we'll add you to the list.",
    subject: "Add me to the NextSketch waitlist",
  },
} as const;
