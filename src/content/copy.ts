import { STEPS } from "@/content/steps";
import { ROUTES, sectionHref } from "@/lib/types";
import type {
  AccentName,
  ProcessPhase,
  ProcessPhaseSlug,
  TeamMember,
} from "@/lib/types";

/**
 * Canonical site copy — Messaging Kit §05 (Rule 4.1: edits are owner
 * decisions, logged). Every user-facing string on the site lives in
 * src/content/*.ts; components never hardcode copy. Since the
 * two-offerings brief (2026-10-15, #53 to #59) much of what the home
 * page says traces to those rows rather than to §05; Rule 4.1 lists
 * which.
 */

export const SITE = {
  name: "NextSketch",
  legalName: "Next Sketch LLC",
  email: "hello@nextsketch.com",
  /**
   * The site's search title and description, rewritten in the words
   * buyers search for (decision-log #59, owner copy 2026-10-15). They
   * replace the 2026-06 drafts approved under #3, which predated #19
   * and carried its em dashes.
   */
  /**
   * V4 (decision-log #90, V4 unit 06): the three steps, not the two
   * offerings, so neither says "AI product development". Builder DRAFT.
   * The #59 pair they replace: "NextSketch | Agentic Systems and AI
   * Automation for Small Business" and "...AI automation and AI product
   * development, based in Downers Grove, IL."
   */
  title: "NextSketch | AI Strategy, Internal Tools and AI Agents for Small Business",
  description:
    "We map how your business runs, then take repeat work off your team: AI set up and taught to your team, software you own, or AI agents built into your tools. Based in Downers Grove, IL.",
  /**
   * The live site's address (the bare domain answers 308 to it,
   * build-note 59). Config, not copy: the share picture is fetched from
   * here on every deployment, previews included (decision-log #99).
   */
  url: "https://www.nextsketch.com",
} as const;

/**
 * The share picture (decision-log #99, Nate, 2026-12-10): what Slack,
 * LinkedIn, texts and email show when someone shares any page. One
 * picture for the whole site, set once in `src/app/layout.tsx`.
 *
 * It is the home hero's poster (`LANDING.backgroundPoster`), cut by the
 * builder and nothing added: the largest 1200:630 window of the
 * 1920x1080 poster centred on the drawn "Customer calls" box (left 6,
 * top 13, 1734 by 910), resized to 1200 by 630 (lanczos3, baseline
 * JPEG, quality 90, 35 KB). The box sits in the middle so apps that crop
 * the edges or show a small square, which take the middle of the
 * picture, still show it (build-note 60).
 *
 * The page source names it by its full live address, never a relative
 * path: Next.js resolves a social picture against the preview's own
 * address on a Vercel preview, which apps cannot fetch (it sits behind
 * the Vercel login). A new picture takes a new file name, so apps that
 * keep the old one fetch the new one.
 */
export const SHARE_PICTURE = {
  /** Served from `public/`. */
  path: "/share-picture.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  /** Builder DRAFT (#99). */
  alt: "Start: Customer calls, a hand-drawn box on a dark dotted grid",
} as const;

/**
 * Pricing, held as one object so the menu row, the footer link and the
 * step pages' Pricing button are literally the same item rather than
 * strings that can drift (decision-log #26). It was the bar's button
 * too until #97 gave that to Guides.
 */
const PRICING_ITEM = { href: ROUTES.pricing, label: "Pricing" } as const;

/**
 * Guides, held as one object for the same reason: the bar's button, the
 * menu row and the footer link are one item (decision-log #97, V4 unit
 * 12).
 */
const GUIDES_ITEM = { href: ROUTES.guides, label: "Guides" } as const;

export const NAV = {
  /** Accessible name of the main nav landmark. */
  label: "Main",
  /**
   * The single item promoted to a button in the bar, beside the burger
   * (owner direction, 2026-08-25). **Since decision-log #97 (V4 unit 12;
   * Nate, notes section 5, locked Dec 7) that is Guides**, which
   * replaces #26's Pricing button; Pricing moves down into the menu.
   *
   * This **supersedes the 2026-07-06 "no CTA in the nav" direction**,
   * narrowly. That call was about conversion — the hero CTA and #start
   * carry it, and a third conversion button was redundant. This is
   * navigation to a page, not a conversion affordance, so it takes the
   * de-emphasized ghost variant rather than the hero's stone advance
   * surface, and the nav still has no conversion CTA.
   *
   * It stays in `items` as well, so the menu keeps its Guides row.
   */
  featured: GUIDES_ITEM,
  /**
   * Pricing, for the step pages' own Pricing button beside each step's
   * button (#88), which read `featured` while that was Pricing.
   */
  pricing: PRICING_ITEM,
  /**
   * Where both wordmarks point. Root-relative, so the lockup reaches
   * the top of the home page from `/pricing` too — a bare `#top`
   * there resolves to `/pricing#top`, which is nothing.
   */
  home: sectionHref("top"),
  /**
   * The menu items, in page order (decision-log #13; anchors per
   * Redesign Unit 02 brief). #start is reached via the CTA and the
   * footer, not a nav item. The "Why" label is DRAFT copy pending
   * owner approval (the held sections' old items are gone with them).
   *
   * #work led the list from decision-log #16 / #21 (2026-08-24) until
   * **#78** (2026-11-13) took the Work band off the home page, and its
   * item with it: Why leads now, in page order. Nothing links to
   * `/#work` any more; the anchor's id stays in `SECTION_IDS` with the
   * other dormant sections'.
   *
   * Pricing took the last slot (decision-log #24, 2026-08-25), as the
   * one item that leaves the page. **Since #97 (V4 unit 12) the list is
   * seven plain links**, the V4 boards' order: Home's sections in page
   * order (Why, Services, Process, About, FAQ), then the two pages
   * (Pricing, Guides). The menu and the footer both map this one list.
   *
   * Items carry a finished `href`, not a `SectionId` the components
   * derive a hash from (decision-log #23). A route has no section id,
   * so the old shape could not express Pricing at all — and the
   * derived `#${id}` broke every other item the moment a second route
   * existed. `sectionHref` keeps the anchors typo-proof: the literal
   * survives, so a bad id still fails typecheck.
   */
  items: [
    { href: sectionHref("why"), label: "Why" },
    { href: sectionHref("services"), label: "Services" },
    { href: sectionHref("process"), label: "Process" },
    { href: sectionHref("about"), label: "About" },
    { href: sectionHref("faq"), label: "FAQ" },
    PRICING_ITEM,
    GUIDES_ITEM,
  ] as const satisfies readonly { href: string; label: string }[],
  cta: "Start a Conversation",
  /** Menu toggle labels (screen-reader copy). */
  menu: {
    open: "Open menu",
    close: "Close menu",
  },
} as const;

/**
 * Footer-only strings. Social platform set narrowed to the two
 * accounts that carry real content (owner call 2026-07-27,
 * superseding docs/decision-log.md #4) — X/Twitter and Instagram are
 * held back until there is content to link to. Both hrefs are the
 * owner's real profiles, closing the URLs-owed launch-readiness item.
 */
export const FOOTER = {
  /** Accessible name of the footer nav landmark. */
  label: "Footer",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nathan-ivy" },
    { label: "Behance", href: "https://www.behance.net/nateivy" },
  ],
} as const;

/**
 * 404 copy — not in Messaging Kit §05; drafted in brand voice
 * (Brand Philosophy §8) — DRAFT pending owner approval, see
 * briefs/build-notes/02-page-shell.md. `body` is owner copy (#59,
 * 2026-10-15): the old line said the site was one page, which stopped
 * being true with `/pricing` (#23).
 */
export const NOT_FOUND = {
  eyebrow: "404",
  headline: "This page doesn't exist.",
  body: "That page isn't here. Head back to see what we build.",
  cta: "Go to the page",
} as const;

export const HERO = {
  /**
   * Messaging Kit §05 Hero Option A. **Superseded** by decision-log
   * #18 (2026-08-24) and retained here only because this whole `HERO`
   * const is dormant — the live hero reads `LANDING.headline`. Kept,
   * not deleted, per the log's convention for superseded material.
   */
  headline: "From idea to production. And we stay.",
  subheadline:
    "NextSketch takes software ideas from concept to production — and stays with you. We figure out what needs to be built, build it correctly, validate it works, and partner with you through what comes next. No handoff. No fluff. A real partner.",
  cta: "Start a Conversation",
  /**
   * Stat strip ships with placeholder numbers per docs/decision-log.md
   * #5 — visually real, numerically obviously unfinal. Real numbers
   * are owner-owed before launch. Labels are DRAFT copy (brand voice,
   * not Messaging Kit) pending owner approval — see
   * briefs/build-notes/03-sections-story.md.
   */
  stats: [
    { value: "00", label: "Products in production" },
    { value: "00+", label: "Ideas validated first" },
    { value: "00%", label: "Partners who stayed" },
    { value: "00", label: "Handoffs after launch" },
  ],
} as const;

/**
 * Landing hero (single-page site) — the dark cinematic re-skin of the
 * supplied template, mapped to NextSketch messaging.
 *
 * **V4 (decision-log #90, V4 unit 06): the V4 Home board's hero, word
 * for word (D4).** The headline, its coral phrase "their plate", the
 * supporting line "We map how your business runs, then fix the slow
 * parts." and the button "Book a 20-minute call" (Rule 3.1, #81; it
 * opens the call form with no step picked) are the board's. The
 * audience line is call O6's: the board's first sentence with "For law
 * firms and real estate teams." in place of "For small and medium
 * businesses." The strip names the three steps, read from `STEPS`. A
 * Rule 4.1 edit that replaces #51's headline and line and #58's
 * audience line. The trust strip (`PROOF`) sits in the hero since #90.
 * The history below is the record of the lines #90 replaced:
 * - headline: owner-supplied, verbatim (decision-log #51, 2026-10-14),
 *   superseding #18's "From idea to production. Gain a real partner.",
 *   which itself superseded Messaging Kit §05 Hero Option A ("From idea
 *   to production. And we stay."). Rule 4.1 no longer traces the hero
 *   to §05: do not "correct" this back to either earlier line.
 * - accentPhrase (`accentWords` until #90, a word set matched one word
 *   at a time; the board's phrase ends before the period, which a word
 *   match would have coloured): the payoff rendered in the coral brand
 *   accent (#47), matched against `headline` verbatim.
 *   It moved with the headline (#51) to the headline's closing promise,
 *   "work in production", as one coral phrase: the old pair also sat at
 *   the end ("production" / "partner"). Kept at the end on purpose:
 *   coral holds 4.5:1 over the footage only inside the hero scrim's
 *   solid band, which the bottom lines sit in at every width; a coral
 *   word higher up (measured: "agentic") drops to 3.5:1 on some frames.
 *   Each entry is matched as a whole word against `headline`,
 *   punctuation-insensitively, so "in" colours only that one word; if
 *   the headline changes, an unmatched word simply renders un-accented.
 * - supportingLine: owner-supplied, verbatim (#51, 2026-10-14). It
 *   replaced a builder draft ("Not a demo, not a pilot…") the same day,
 *   which had replaced Messaging Kit §03 Message 4 (The Relationship).
 * - audienceLine: owner copy (#58, 2026-10-15), who the site is for. It
 *   sits under the supporting line, which is where it fit: the brief
 *   allowed it into the hero only if the hero still fit at 1024x768,
 *   and the right column is shorter than the headline column there, so
 *   it adds no height (build-note 36 has the measurements).
 * - capabilities: the three steps since #90, read from `STEPS`; until
 *   then the two offerings (Taxonomy §1, exact casing, #53),
 *   shown as the slow capability strip sanctioned in UX spec §Motion
 *   inventory — no invented numbers or social proof (Brand Philosophy
 *   §10, Rule 4.3). **Read from `SERVICES`**, so the strip, the cards
 *   and `/pricing` cannot disagree, which is the one-vocabulary rule of
 *   #27/#28 carried onto the two names. The Messaging Kit (outside this
 *   repo) still carries older names: **do not "correct" these to it.**
 * - cta: the Rule 3.1 primary; opens the qualification modal.
 *
 * backgroundVideo/backgroundPoster are config, not copy — the
 * owner-supplied hero loop (self-hosted in /public, as the footage it
 * replaced was; decision-log #46, 2026-10-05), shipped exactly as
 * delivered. The poster is the clip's first frame — painted at once,
 * and the reduced-motion / no-JS view.
 */
export const LANDING = {
  wordmark: SITE.name,
  headline: "Your team loses hours to repeat work. We take it off their plate.",
  /**
   * Kept at the end on purpose, as #51's was: coral holds 4.5:1 over the
   * footage only inside the hero scrim's solid band, which the bottom
   * lines sit in at every width.
   */
  accentPhrase: "their plate",
  supportingLine: "We map how your business runs, then fix the slow parts.",
  /** Call O6 (the board says "For small and medium businesses."). */
  audienceLine:
    "With AI that does real work, or software you own. For law firms and real estate teams.",
  capabilities: STEPS.map((step) => step.name),
  cta: "Book a 20-minute call",
  /** Accessible name for the decorative capability strip. */
  capabilitiesLabel: "What we build",
  backgroundVideo: "/hero-loop.mp4",
  backgroundPoster: "/hero-loop-poster.jpg",
} as const;

/**
 * Why (#why) — process mapping (decision-log **#55**, owner-approved
 * 2026-10-15). The section keeps its slot right after Work, its `#why`
 * id and its "Why" nav label; what it argues changed. It no longer
 * traces to Messaging Kit §05: the old "most firms build what you ask
 * for" reframe is superseded by the thing that sets NextSketch apart,
 * mapping how a business really works before building anything.
 */
export const MANIFESTO = {
  /** Section eyebrow — mono micro-label above the headline. Owner copy (#55). */
  eyebrow: "Process mapping",
  /**
   * V4 Home board copy (#90): "AI" where #55 said "agents", because the
   * map now leads to any of the three steps.
   */
  headline: "Most firms drop AI in and hope. We map first.",
  /**
   * The headline's coral payoff phrase (docs/04-ux-spec.md
   * §Typography), matched against `headline` verbatim. Edit the two
   * together: a phrase that stops matching renders the headline
   * unaccented. Moved here from manifesto-section.tsx (build-note 34).
   */
  accentPhrase: "map first",
  /**
   * The V4 Home board's two paragraphs (#90), in one left column. The
   * second closes on `keep`, set `font-medium` as the board sets it.
   * #55's two paragraphs (product and UX, agents) are replaced.
   */
  body: [
    "We trace how a request moves from inbox to done and mark every step your team repeats by hand.",
    "That map shows where AI or new software saves real time, and where it would just add noise. If nothing is worth building, we'll tell you.",
  ],
  keep: "You keep the map either way.",
  /** The four phases' accessible name, under the map (the board's). */
  phasesLabel: "How we work",
} as const;

/**
 * Process — Map, Build, Validate, Optimize (decision-log **#55**, owner
 * copy 2026-10-15). **Since #90 (V4 unit 06) the phases sit under the
 * process map in Process mapping (`#why`), on `#process`**, so the
 * heading, its payoff phrase and the eyebrow are no longer rendered
 * (dormant); the phase lines are the V4 Home board's. The step pages
 * carry their own four (#88); until #88 the service routes read these. It no longer traces to Messaging Kit §05:
 * Strategy became Map, Partner became Optimize, and Validate is
 * unchanged. Slugs follow the names (Taxonomy §2), so none is a fossil;
 * they appear in no URL and no payload.
 */
export const PROCESS = {
  /** Section eyebrow. Drafted in Redesign Unit 02; owner copy since #55. */
  eyebrow: "How we work",
  headline: "Map. Build. Validate. Optimize.",
  /**
   * The headline's coral payoff phrase, matched against `headline`
   * verbatim; the period rides along so the final beat lands as one
   * coral unit. Shared by `/`'s Process section and the service routes'
   * §How it works, so both land the same word. Moved here from those
   * two components (build-note 34).
   */
  accentPhrase: "Optimize.",
  /**
   * The aside, in the design system's coral-italic treatment (the one
   * sanctioned italic). Originally the handwritten margin note of the
   * retired sketch system. It moved from Validate to Map with #55, and
   * `annotationPhase` says where it renders so neither component
   * carries the phase as a literal.
   */
  annotation: "this is the part most firms skip",
  annotationPhase: "map" satisfies ProcessPhaseSlug,
  phases: [
    {
      order: "01",
      slug: "map",
      name: "Map",
      description:
        "We map your process, your team, and how the work really gets done. Every step someone repeats by hand gets marked. That's where AI or software helps, and where it doesn't.",
      accent: "gold",
    },
    {
      order: "02",
      slug: "build",
      name: "Build",
      description:
        "We build what the map calls for: AI set up for your team, software you own, or agents inside your tools.",
      accent: "lavender",
    },
    {
      order: "03",
      slug: "validate",
      name: "Validate",
      description:
        "We confirm it works. In production. Not in a demo. Working software doing the job it was built to do.",
      accent: "rose",
    },
    {
      order: "04",
      slug: "optimize",
      name: "Optimize",
      description:
        "We stay. Every month we watch what's running, fix what breaks when your tools change, and keep improving what we built.",
      accent: "sage",
    },
  ] as const satisfies readonly ProcessPhase[],
} as const;

/**
 * The proof band directly under the hero, above Manifesto since the Work
 * band came off (decision-log **#58**, **#78**). Three short claims,
 * owner copy 2026-10-15; a band, not a section, so it takes no index, no
 * heading and no nav item.
 */
export const PROOF = [
  "Live in weeks, not quarters",
  "Prices on the page",
  "We stay after launch",
] as const;

/*
 * Selected-work (#work) copy moved to src/content/work.ts when the
 * section went live (decision-log #16, 2026-08-24) — it carries a
 * structured item inventory now, which is the src/content/services.ts
 * precedent for a section outgrowing this file. The retired
 * placeholder-tile strings went with the paper-era grid. The band is
 * dormant since #78 (2026-11-13), and work.ts with it.
 */

/**
 * About (#about) copy: the team you work with (decision-log #63, owner
 * copy 2026-10-15, the about-team brief's Part B, amended by the owner
 * the same day before merge). Not in Messaging Kit §05. It was the solo
 * "about me" until #63: NextSketch is a small team now, so no line here
 * says or implies one person, and **the section does not introduce or
 * speak about any one person** (owner, 2026-10-15). Who each person is
 * lives on the back of their card (`bio`), not in the section's text.
 *
 * **V4 (decision-log #92, V4 unit 08): the V4 Home board's (04) Who you
 * work with.** The eyebrow, headline, intro and `body` are the board's,
 * word for word (sprint decision D4); `body` is one paragraph now, the
 * board's second, in place of #63's two.
 *
 * `team` is the list the section maps: Nate, Julie and, since #66,
 * Asha, NextSketch's AI Content Creator, who is always labeled as AI.
 * Adding a member is a row here plus their clip and poster under
 * `/public/team/` (`TeamMember`, src/lib/types.ts); the component does
 * not change. `video` and `poster` are asset paths (config, not copy),
 * kept beside the person they show, as `LANDING.backgroundVideo` is.
 *
 * Nathan's own story (the 2026-08-24 biography) left the section at the
 * owner's direction on 2026-10-15, and with it the Rule 3.4 exemption
 * decision-log #20 had granted it: the gate's `ALLOWED` list is empty
 * now (scripts/check-banned-terms.mjs), so the retired physical-design
 * terms fail here like anywhere else.
 *
 * Whether the intro's "and after" settles the "we stay" promise the
 * 2026-08-24 closing paragraph carried is an open owner call (#20).
 */
export const ABOUT = {
  /** Section eyebrow: owner copy since the V4 Home board (#92). */
  eyebrow: "Who you work with",
  headline: "A small, senior-led team. On purpose.",
  /**
   * The headline's coral payoff phrase, matched against `headline`
   * verbatim and without the trailing period, so the full stop stays
   * linen. Moved here from about-section.tsx (build-note 34).
   */
  accentPhrase: "On purpose",
  intro:
    "NextSketch is a small, senior-led team based in Downers Grove, IL. You work with the same people from the first call to launch, and after.",
  body: [
    "No account managers and no hand-offs between departments. We run this business on the same AI tools we set up for clients. We use what we sell.",
  ],
  /**
   * The team, in the order the row shows them. `name` and `title` are
   * always shown beneath the card. The back of the card carries `bio`,
   * written to fill it (owner, 2026-10-15: "descriptions can be longer
   * now to fill the back of the card"), and its accessible description.
   * Keep it near 250 characters: the cards stack below `lg:`, so the
   * smallest is 272px (a 320px phone), and that holds it; from `lg:`
   * they are about 283px, 368px from `xl:` (three or five people), or
   * 436px (four). `alt` is the avatar's accessible name.
   *
   * **The V4 order is Nate, Julie, Caroline, Devin, Asha** (#92, the V4
   * Home board). A card ships only with its person's real `bio` and clip
   * (sprint decision D14). **Caroline (Lead Marketing Strategist) and
   * Devin (Software Developer)** joined the same day (#92, amended): their
   * names and titles are the board's; their clips are the owner's,
   * installed byte-identical, with builder-cut first-frame posters at
   * 960×960. **Their `bio` lines are owner-approved copy**
   * (builder-written from their LinkedIn profiles at Nate's direction,
   * approved as drafted by Nate on 2026-12-09): Caroline's from her
   * About (product marketing and growth for SaaS companies across Brazil
   * and South Korea, launches, positioning, activation and retention),
   * Devin's from his experience (full-stack engineering in Go, Python and
   * React, shipping new releases and keeping legacy code running). As
   * with Julie, no employer is named. Devin works with NextSketch
   * part-time (owner, 2026-12-09); his approved `bio` does not say so.
   * Their `alt` lines are builder DRAFT.
   *
   * **Asha is an AI, and her row says so** (#66): her title, her `alt`
   * and the first words of her `bio`. All four of her fields are owner
   * copy, verbatim (the asha-team brief's Part B, 2026-10-23).
   *
   * Titles are owner copy (Nate's set 2026-10-15; Julie's "Director of
   * Operations" from the V4 Home board, call O7, #92, which replaced
   * "Client Partner"). Julie's `alt` follows her title (builder DRAFT).
   * **Both `bio` lines are owner-approved copy** (builder-written,
   * approved as drafted by Nate on 2026-10-15): Nate's from his own
   * 2026-08-24 biography (trained in
   * physical product design, where work had to survive tooling, cost and
   * a real person's hands; then digital, then agents; nothing counts until
   * it ships and someone uses it), Julie's from her LinkedIn experience
   * (digital product management, customer innovation and experience
   * design, product roadmapping, a co-founder of her own venture; her
   * employer and venture are deliberately not named). Nate's `alt` writes
   * his title with "and" so it reads aloud cleanly; also DRAFT.
   */
  team: [
    {
      id: "nate",
      name: "Nate",
      title: "Founder / Lead Architect",
      alt: "Nate, Founder and Lead Architect of NextSketch",
      bio: "Trained in physical product design, where everything had to survive tooling, cost and a real person's hands. Then digital, then agents. Now architects the agentic systems and products we build, held to the same bar: it ships and someone uses it.",
      video: "/team/nate.mp4",
      poster: "/team/nate-poster.jpg",
    },
    {
      id: "julie",
      name: "Julie",
      title: "Director of Operations",
      alt: "Julie, Director of Operations at NextSketch",
      bio: "Comes from digital product management, customer innovation and experience design, shaping roadmaps and the experiences people actually use. A co-founder herself, she is your partner from the first call to launch, keeping the work clear and moving.",
      video: "/team/julie.mp4",
      poster: "/team/julie-poster.jpg",
    },
    {
      id: "caroline",
      name: "Caroline",
      title: "Lead Marketing Strategist",
      alt: "Caroline, Lead Marketing Strategist at NextSketch",
      bio: "Comes from product marketing and growth at SaaS companies in Brazil and South Korea: launches, positioning, onboarding and retention. Now shapes the marketing we set up for clients, starting with what your customers do and say.",
      video: "/team/caroline.mp4",
      poster: "/team/caroline-poster.jpg",
    },
    {
      id: "devin",
      name: "Devin",
      title: "Software Developer",
      alt: "Devin, Software Developer at NextSketch",
      bio: "A full-stack engineer who ships and maintains production software in Go, Python and React. He builds the internal tools and agent integrations we deliver, written so your team can own them after launch.",
      video: "/team/devin.mp4",
      poster: "/team/devin-poster.jpg",
    },
    {
      id: "asha",
      name: "Asha",
      title: "AI Content Creator",
      alt: "Asha, AI Content Creator at NextSketch",
      bio: "An AI, not a person. She hosts our YouTube Shorts, short breakdowns of how agentic systems and AI products get mapped, built and kept running. Every video is made in-house with AI. One more way we use what we sell.",
      video: "/team/asha.mp4",
      poster: "/team/asha-poster.jpg",
    },
  ] satisfies readonly TeamMember[],
} as const;

/**
 * Testimonials (#voices) strings — placeholder blocks until original
 * clients re-approve rewritten quotes (Rule 4.2; docs/decision-log.md
 * sprint plan Decision 7). Headline is DRAFT in brand voice;
 * placeholderLabel is the UX spec's placeholder-state text. Both
 * pending owner approval — see briefs/build-notes/04-sections-proof.md.
 */
export const TESTIMONIALS = {
  headline: "In their words",
  placeholderLabel: "Client quote — pending approval",
} as const;

/**
 * FAQ (#faq) section heading — the six Q&As themselves are canonical
 * (src/content/faq.ts, verbatim per Rule 4.1), but no heading exists
 * for the section in Messaging Kit §05 (architecture row 10 names
 * only the Q&As). Headline is DRAFT in brand voice pending owner
 * approval — see briefs/build-notes/05-sections-convert.md.
 */
export const FAQ = {
  headline: "Common questions",
} as const;

export const FIT = {
  headline: "Built for founders and business owners who are ready to move.",
  body: [
    "We work with founders and small-to-medium businesses that have a real idea worth building or a half-built product worth finishing. You don't need to be technical. You need to have clarity on the problem and the authority to move.",
    "If you're still exploring whether AI or software applies to your business — we're probably not the right fit yet. Come back when you're ready to build.",
  ],
} as const;

/**
 * The next step (#start): the V4 Home board's close, word for word
 * (#90). "Book a 20-minute call" opens the call form with no step
 * picked (D10). The eyebrow was a Redesign Unit 02 draft; the board
 * makes it owner copy.
 */
export const FINAL_CTA = {
  eyebrow: "The next step",
  headline: "Not sure where to start? Give us 20 minutes.",
  /**
   * The headline's coral payoff phrase, matched against `headline`
   * verbatim (build-note 34). Home's alone since #88: the step pages
   * carry their own close.
   */
  accentPhrase: "20 minutes",
  body: "We'll tell you honestly where AI fits in your business, and where it doesn't. No pitch, no pressure.",
  cta: "Book a 20-minute call",
} as const;

/**
 * Accent assignment sanity surface for downstream units (Taxonomy §2).
 * Dormant dead data (build-note 34, F10): never rendered. Its keys
 * follow the phase slugs (#55) only so it keeps compiling.
 */
export const PROCESS_ACCENTS: Record<
  (typeof PROCESS.phases)[number]["slug"],
  AccentName
> = {
  map: "gold",
  build: "lavender",
  validate: "rose",
  optimize: "sage",
};
