# Build Note 56: V4 Unit 10, Guide Pages

**Date:** 2026-12-10 · **Branch:** `v4/10-guide-pages` · **Base:** `sprint/v4` @ `8079a0c` (unit 09 merged, PR #63, with #94)
**Status:** COMPLETE, waiting on Nate's review. Each of the three guides has its own page at `/guides/<slug>`, read like a blog post in its PDF's words, as the V4 guide page boards draw it: three paragraphs open, then the name and email box, the rest opening in place, the PDF at the end, the other two guides under it. Every page that existed before renders byte-identical markup. All four gates green. No PR: Nate opens it, **into `sprint/v4`**.
**Decision:** **#95** (guide pages). Next free row **#96**, next build note **57**.
**Brief:** "V4 Unit 10: Guide Pages" (2026-12-10, updated: all three guides, built from their PDFs).
**Nate's calls this session (Dec 10, before building):**
1. The nine hand-drawn flowcharts: **rebuild them as site diagrams** with real text.
2. Asha's art with hand-lettered labels: **keep it as illustrations**, the labels named in the alt text.
3. Growing Your AI's box: **after the "11 to 40" line**, which counts as its third paragraph.

---

## Pre-flight

- `sprint/v4` pulled (`8079a0c`); `v4/10-guide-pages` cut from it, clean tree.
- **Read:** brief 00, brief 10, build notes 55 and 45, the README of the mock-ups, the guide page boards (`pages\07-guide-page.html`, `07b-guide-page-after-sign-up.html`, `screens\parts\07*`), `guide.ts`, `guide-signup.ts`, `guide-signup-form.tsx`, `guide-feature.tsx`, `more-guides.tsx`, `inner-page.tsx`, `diagram.tsx`, `/guides`, `next.config.ts`, and the Next docs on `generateStaticParams`, `dynamicParams`, `generateMetadata` and `next/image` (`preload` replaces `priority` in 16).
- **The PDFs, read three ways** (text spans with fonts and positions, every page rendered, every embedded image extracted):
  - **The Small Business Guide to AI** (13 pages) carries real text. Its pictures are separate embedded images: ten illustrations (1800px JPEG) and three flowcharts (PNG).
  - **Keeping AI in Check** and **Growing Your AI** (14 pages each) are a full-page picture per page under a **recognised-text layer** (OCR). The layer reads cleanly, but it has no bold or italic, so emphasis was read off the page pictures. **It skips the hand-drawn flowcharts' words**: those exist only in the pictures.
- **What the guides hold that the brief's list doesn't name:** tables, a bar chart (Growing's survey), a figure callout ("11 to 40"), "What that's worth" figures with a total, a score key, checklists, numbered methods down the page, cycles across it, a dark "Start a conversation" box, a sources list, and **nine flowcharts** whose words are only in the picture. The flowcharts were the one real question (their words aren't in the text, and the brief says never to guess), so I asked; everything else is composed from the site's cards, lists and type (builder calls below).
- **Before-shots:** the guide pages didn't exist. For the surfaces I touched (`MoreGuides`, the sign-up hook and form, the browser mark), I built `sprint/v4` as a baseline (`.claude/base`, gitignored, deleted after) and compared markup instead (Verification).
- **Gap list:** the guides' text as content; a renderer per PDF piece; the diagrams; the gate (box, asked once, before paint); the route; "What to read next"; docs, row, this note.

## What shipped

### Routes and slugs

- **`/guides/[slug]`** (`src/app/guides/[slug]/page.tsx`): one page per guide in `GUIDES`, prerendered at build (`generateStaticParams`); **any other slug is a 404** (`dynamicParams = false`). A guide in `GUIDES` with no page text fails the build.
  - `/guides/small-business-guide-to-keeping-ai-in-check`
  - `/guides/small-business-guide-to-growing-your-ai`
  - `/guides/small-business-guide-to-ai`
- The slugs are unit 09's (build note 55, call 7), so "Or read it here" and "Read the guide" on `/guides` land on the right pages with no change there.
- IDs on a guide page: `guide-headline` (the `<h1>`), `guide-part-{n}` (each `<h2>` in the guide), `related-heading`, `guide-close-headline`.

### How a guide's text is stored (`src/content/guide-pages/`)

- **One file per guide**, `{slug}.ts`, exporting a `GuideText`: the PDF's own `subtitle` (the hero's line), the title's coral `accentPhrase`, the DRAFT `searchTitle` and `searchDescription`, and **`blocks`**: one block per heading, paragraph, list, card row, table, quote, picture or diagram, **in the PDF's order**.
- **Block kinds** (`types.ts`): `section` (label + `<h2>`), `subheading`, `p`, `caption`, `list` (bullet, number, check; `boxed`), `cards` (2 to 5 columns, numbered plain or coral, `fix` lines), `compare` (before and after), `quote`, `math` (quick math), `process` (a numbered method), `steps` (a cycle), `table` (with bold columns, a coral column, row dots), `bars`, `stat`, `worth`, `score`, `contact`, `sources`, `picture`, `diagram`, and **`gate`**, where the open part ends.
- **Inline marks:** `**bold**` (the PDFs' bold lead-ins) and `[text](href)` (a link), rendered by `RichText` (`rich-text.tsx`). Nothing else is parsed.
- `index.ts` maps slug to text (`guideText`); `copy.ts` holds the board's own words (`GUIDE_PAGE`), kept apart so the client gate doesn't pull every guide into the browser's bundle.

**How to add the next guide's page:**
1. Add the guide to `GUIDES` (unit 09's steps: PDF, cover, entry).
2. Write `src/content/guide-pages/{slug}.ts` from its PDF, block by block, with a `gate` after its third paragraph. Put its pictures in `public/guides/{slug}/` as `p{nn}-{what}.{ext}`.
3. Add one line to `index.ts`. The build fails until step 2 and 3 are done, so a guide can't go live without its page.
4. Run the word check (`wordcheck.mjs`, below) against its PDF.

### Each PDF piece, as a web piece

| In the PDF | On the page |
|---|---|
| Section label ("01 · EXECUTIVE SUMMARY") and page title | the mono eyebrow over a Playfair `<h2>`, as the board sets its headings. A label the PDF repeats on a continuation page is kept. |
| Paragraphs, bullets | the board's body type; bullets behind its coral diamonds |
| Numbered list, checklist | numbers as written; empty check boxes (each item in its own card in the two newer guides, as their PDFs box them) |
| Cards (the risks, the guardrails, "Inside this guide", "You stay in charge") | the site's `card`, side by side from `sm:`, stacked on a phone. Rows of four or five run wider than the reading column from `lg:` (to 56rem). |
| Numbered markers | the number in a ring: coral where the PDF's marker is coral, quiet where it is beige |
| "FIX" lines | under a rule inside the card, behind a coral mono "Fix" |
| Before and after | two cards with an arrow; the after card coral-bordered, its items behind coral diamonds; each note in the coral Playfair-italic aside |
| Big italic quotes | the coral Playfair italic, under the PDF's thin coral bar |
| Quick math | three small cards joined by arrows (down on a phone); the last coral-bordered with a coral figure where the PDF fills it coral |
| Numbered method with arrows | numbered rings down the page, a line and arrowhead between steps |
| Four steps across with arrows | four cards across from `lg:` with arrows, stacked with arrows below |
| Tables | real tables in a card, the head in the mono micro-label; each row a small card on a phone, its column labels beside the values |
| Growing's survey bars | thin bars on a `muted` track, coral for the 14% |
| "11 to 40" | a card with the figure in coral beside its sentence |
| "What that's worth" | figures under rules, then the total in a coral-bordered card |
| "Your score" | three cards, the last coral-bordered |
| The dark "Start a conversation" box | a card with the address as a coral serif mailto link |
| Sources | a small muted list |
| Asha's pictures | images at the column's width, rounded, with alt text (DRAFT) |
| Hand-drawn flowcharts | **rebuilt diagrams** (below) |

**Colours stay marks, never fills** (sprint rule): every coral fill in the PDFs became a coral border, figure or label. The type, cards and spacing are the site's; nothing of the PDFs' cream look came across.

### The nine flowcharts, rebuilt (`guide-diagrams.tsx`)

- **Three shapes** cover them, each spec-driven from the guide's content file:
  - `flow`: boxes and yes-or-no questions down a spine, with side branches, a split into two boxes (`fork`) that may meet again, and a loop back up (six diagrams).
  - `keys`: agents over tools, one line per key, every tool down to the one place a person steps in (both "Where everything lives" in the newer guides).
  - `system`: the AI guide's "Where everything lives".
- **The site's diagram language (#60):** the bracket frame on the dot-grid canvas, mono kickers, lines and arrowheads in `muted-foreground` at 80%, **coral on the one box and label that are the point** (the person, the checkpoint, the booked job), **never on a line**.
- **Words at reading size** (14 to 15px from `sm:`), since they are the guide's words, not decoration. The DOM reads in the flow's order; lines are hidden from screen readers. A loop's label sits beside its run but reads last, after the box the loop leaves from.
- **On a phone** a side branch hangs off to the right on an elbow while the spine carries on down the middle, so the flow never seems to pass through a side box. The system diagram stacks its boxes there, each link's label on its box's edge, one arrow into the system.
- Every word in them is listed under DRAFT below.

### Pictures, and where each came from

- **Keeping AI in Check** (3) and **Growing Your AI** (4): **Asha's originals** from `Guide 2\` (1344×752 PNG), byte-identical. `_5` and `_8` are the same file (same hash); `_5` ships.
  - Keeping: `p09-the-keys.png` (`_1`), `p12-every-month.png` (`_2`), `p14-want-help.png` (`_3`).
  - Growing: `p06-built-in.png` (`_4`), `p10-four-jobs.png` (`_6`), `p12-grow.png` (`_7`), `p14-want-help.png` (`_5`).
- **The Small Business Guide to AI** (10): no originals in the project folder, so **the image streams embedded in its PDF**, byte-identical (1800px JPEG): `p01-agents-at-work`, `p02-where-work-leaks`, `p03-mapping-the-work`, `p04-button-or-agent`, `p05-train-or-agent`, `p06-inside-an-agent`, `p08-a-tuesday`, `p10-five-agents`, `p12-better-every-month`, `p13-want-help` (all `.jpg`).
- Never a whole PDF page; the flowcharts are diagrams, not pictures. Hand-lettered labels in the art (Coach, Librarian, Voice, Connector; Brain, Routine, Memory, Tools, Rules; the six agents) stay part of the art and are named in its alt text (Nate's call 2).
- The originals come to 16.5 MB, heavy for a page, but `next/image` serves each at the column's width as WebP, and every picture after the first loads lazily.

### The box, and "asked once" (`guide-gate.tsx`)

- **The open part** is every block before the guide's `gate`: the first three paragraphs, with whatever sits between them (D18).
  - The Small Business Guide to AI: the board's break ("…Knowing what to build is.").
  - Keeping AI in Check: through "An agent is AI that can take a step on its own…", so "Inside this guide" and "The eight risks at a glance" come along.
  - Growing Your AI: through the "11 to 40" line (Nate's call 3).
- **Locked:** the rest shows its first 15rem fading out (the board's mask), `aria-hidden` and `inert`; the box follows: the board's "Free to read", "Read the rest of the guide", line, Name and Email, "Keep reading", and "You only do this once. After that, every guide on the site stays open for you."
- **Sending it** uses the sign-up every guide form shares (`useGuideSignup`, `kind: "guide"` naming this guide; #93, #94): the lead is saved (one person, one lead), that guide's email goes out, the visitor is marked signed up. **Nothing downloads** (the hook's new `download: false`): the rest opens right there and takes focus; it fades in, motion-safe only. A failure keeps the box, the typed answers and no mark, with the escape hatch.
- **Asked once:** a browser holding the `downloaded` or `form` mark reads every guide in full. **Before paint:** the gate renders a one-line inline script that sets `<html data-guide-open>` from that mark, and `globals.css` opens the rest and hides the box off it, so a returning reader never sees the box flash or the page jump at hydration (and a reload mid-guide keeps its place).
- **Without JavaScript** the box stays; its form's action is the escape-hatch mailto.
- **Shared, not forked:** the form is `GuideSignupForm` with a third tone, `gate` (the board's `mt-6`), and two optional props (`submitLabel`, `smallPrint`), whose defaults are the pop-up's words; `MoreGuides` takes `headingId`, `copy`, `covers` and `all`; `guide-offer.ts` exports the mark's key and its signed-up values for the script.

### What search engines receive

- **The whole guide, in the served HTML** (D13): every paragraph, card, table, the rebuilt diagrams' words, and the PDF link. Checked by fetching each page without a browser (below). The box hides the rest from people only.
- Each page has its own `<title>` and description (DRAFT).
- The PDFs stay `noindex` (#76), served inline under their clean names.
- **Not in this unit** (the brief's out-of-scope list): a sitemap, and search markup for gated text. Google's guidance for text shown to search engines but gated for people is to mark it with paywalled-content structured data; I'd recommend adding it with the sitemap.

## Verification

All against production builds (`next start`), in headless Chrome over CDP. Scripts in this session's scratchpad.

**The words, by machine** (`pdffrags.py` + `wordcheck.mjs`): every line of each PDF's text (cover, running headers and footers, page numbers left out; curly quotes straightened) must be found in the page's rendered text **in order**, and **every stretch of the page's text must be covered by a PDF line** (nothing extra). The rebuilt diagrams and the board's "Keep a copy" card are set aside, since neither is in the PDF's text.

| Guide | PDF lines | Case-folded | Case-exact, as rendered |
|---|---|---|---|
| Keeping AI in Check | 332 | all found, in order, nothing extra | same |
| Growing Your AI | 299 | all found, in order, nothing extra | same |
| The Small Business Guide to AI | 170 | all found, in order, nothing extra, but page 8's repeated table header (dropped, print-only) | same, except its two table heads, which render in the site's capitals (the PDF's are plain case) |

The two newer guides' section labels are stored in sentence case and set in capitals by CSS, as every eyebrow on the site is; rendered, they match the PDFs' capitals exactly.

**Served HTML** (`served.mjs`, 35 of 35): each page answers 200 from the static cache; holds every PDF line and the diagrams' words; links its PDF at the end, which serves `application/pdf`, inline under its clean name, `noindex`; shows the other two guides under "What to read next"; links back to `/guides`; its no-JS form posts to the mailto; no em dashes. `/guides` links all three guide pages, each 200. An unknown slug is a 404.

**End to end** (`gate-e2e.mjs`, 25 of 25; the wired server, the recorder running the real `scripts/inbound-leads.gs` against an in-memory Sheet, Resend recorded):

| Case | Result |
|---|---|
| Fresh visitor | the rest locked (15rem, `aria-hidden`, `inert`); the box right after it; three paragraphs open |
| Signs up on Keeping AI in Check | the rest opens in place, focus moves to it, it fades in; mark `downloaded`; **no download**; Sheet: one row, Asked For `guide:small-business-guide-to-keeping-ai-in-check`; one email to the visitor, "Your copy of The Small Business Guide to Keeping AI in Check", linking its PDF; the upsert names the guide |
| Same browser, the other two guides | open in full on load, `html[data-guide-open]` set |
| Mark `form` / `downloaded` / `closed` | open / open / locked |
| JS chunks blocked, mark set | open before React: the box hidden, the rest full height |
| JS chunks blocked, no mark | the box, the rest at 15rem, the form's action the mailto |
| Same email on Growing Your AI | still one row; Asked For lists both guides; its own email ("…Growing Your AI") |
| Reduced motion | opens with no animation |
| Forced capture failure | still locked, no mark, the failure line with the escape hatch, the name kept |

**Keyboard and screen reader** (`a11y.mjs`, real Tab presses, Chrome's accessibility tree):
- Locked: the lockup, "Guides", then Name, Email, "Keep reading", the two "Read the guide" links, "See all guides", "Book a 20-minute call". Nothing in the locked rest is reachable; its headings are absent from the tree.
- Open: the rest's links ("hello@nextsketch.com", "Download the PDF") join the order; all 52 headings (Keeping AI in Check) are exposed: `h1`, the guide's `h2`s and card `h3`s, "What to read next.", the close.
- Every stop has a visible focus outline.

**Layout:**
- Full pages at 1280 (all three, open and locked), 360 (all three), 1920 (Growing Your AI); every diagram and table cut out at 360, 640, 768 and 1280. Checked against the boards and the PDF pages.
- **No sideways scroll and no clipped text** at 320, 360, 390, 768, 1024, 1280 and 1920, open and locked, all three guides (`overflow.mjs`, 42 of 42).

**Unchanged surfaces:**
- the prerendered markup of `/`, `/pricing`, `/guides` and the three step pages against `sprint/v4` (6 of 6 identical, scripts and asset hashes aside);
- the pop-up's rendered markup on Home and a step page at 390 and 1280 (4 of 4 identical).

**Gates:** `npm run lint`, `npm run typecheck`, `npm run build`, `npm run banned-terms` (clean, 112 files), all green.

## DRAFT lines (for Nate)

**Search titles and descriptions:**
- The Small Business Guide to AI, Free Guide | NextSketch · "How we fit AI into a business, and what it hands back to you: hours, money and fewer dropped balls. A free guide for small business owners."
- The Small Business Guide to Keeping AI in Check, Free Guide | NextSketch · "How to let AI agents do real work without risking your clients, your data or your good name: the eight risks, a plain fix for each, and six questions to answer first."
- The Small Business Guide to Growing Your AI, Free Guide | NextSketch · "How to go from one helpful AI tool to AI that runs through your whole business: why AI stalls, how we grow an agent, and a quick way to grade yours."

**Alt text** (one per picture):
- AI `p01`: A shop owner sips coffee at her desk while small robots answer the phone, carry paperwork, check the laptop and fill in the calendar.
- AI `p02`: The owner thinks it over as a job moves from a phone call to a laptop, a stack of papers and a folder, with loose papers dropping out between the steps.
- AI `p03`: The owner and a colleague draw a map of how her work moves, step by step, on a big sheet of paper, with a small robot helping.
- AI `p04`: Two desks side by side. On the first, a big button on the screen gathers cobwebs beside a pile of paper. On the second, a robot carries the finished job to the owner at the door.
- AI `p05`: A steam train runs into a box left on its track, while a small robot in a cart steers around another box on its own path.
- AI `p06`: A small robot at the centre, linked to five drawings labelled Brain, Routine, Memory, Tools and Rules.
- AI `p08`: Before: the owner is up a ladder painting, her phone ringing in her pocket, sticky notes on the wall. After: on the same ladder she reads a text while a robot answers the phone and books the job on a calendar.
- AI `p10`: The owner stands with her arms crossed beside a row of robots, each wearing a sign: Intake, Documents, Follow-ups, Scheduling, Research and Security.
- AI `p12`: Four scenes in a circle joined by arrows: mapping the work, the robots at work, reviewing the results together, and tuning a robot.
- AI `p13`: The owner smiles over her coffee at a screen showing her agents at work and a rising chart.
- Keeping `p09`: At her desk in a law office, the owner hands one key to a small blue robot while a green robot stands guard with a shield.
- Keeping `p12`: The owner and a colleague sketch a loop of three small robots in a notebook while the same three robots watch from the table.
- Keeping `p14`: The owner relaxes in her chair with coffee and her phone while small robots work at the desk and the filing cabinet, and one stands guard at the door.
- Growing `p06`: The owner smiles over her coffee at her desk while three small robots pass a note along to one holding a gear.
- Growing `p10`: The owner stands with her arms crossed beside four robots wearing signs: Coach, Librarian, Voice and Connector.
- Growing `p12`: The owner and a colleague go over a checklist and a rising bar chart, three small robots beside them, a dashed loop drawn around the table.
- Growing `p14`: The owner relaxes in her chair with coffee and her phone while four small robots pass notes along a dashed path, the last one holding up a finished task.

**Every flowchart word**, read off the PDFs' pictures (in reading order; "·" joins a kicker's two parts):
- **Keeping AI in Check, "The guardrail loop":** Start · New job / A job comes in → Rules · Check / Agent checks its rules → Risky step? → No: Agent · On its own / Agent does it; Yes, or unsure: Checkpoint · A person / A person says yes or no → Record · Always / Every step gets saved.
- **Keeping AI in Check, "The same Tuesday, after":** 7 p.m. · New email / A new lead writes in after hours → Intake agent · Overnight / Replies within a minute, books a call → Drafts · Waiting / Follow-ups drafted, not sent → Morning · You / You OK them over coffee → Record · Always / Every step saved where you can see it.
- **Keeping AI in Check, "Where everything lives":** Agent: Scheduling, Intake, Follow-ups; Your tool: Calendar, Email, CRM (keys: Scheduling to Calendar; Intake to Calendar and Email; Follow-ups to Email and CRM) → Checkpoint · A person / Anything risky waits for your OK. Note: "Each line is a key. No line, no access."
- **Growing Your AI, "The improvement loop":** Step 1 · Teach / Teach it what it got stuck on → Step 2 · Test / Test it on real examples → Step 3 · Turn on / Turn the update on → Step 4 · Check / Check how it did, with you → back to Step 1: "Every month".
- **Growing Your AI, "The same evening, after":** 6 p.m. · Message / A buyer asks about a listing → Intake agent · Right away / Answers and asks two questions → Calendar · Booked / Saturday showing on your calendar → Ready to offer? → No: Agent · Keeps going / Sends listing details; Yes: Handoff · You / You get the whole story.
- **Growing Your AI, "Where everything lives":** as Keeping's, ending Handoff · A person / You step in with the whole story; the same note.
- **The Small Business Guide to AI, "How an agent works a job":** Start · Phone or inbox / A call, form or email comes in → Think · The AI brain / Reads the job, picks the next step → Act · Your tools / Books, texts or fills a form → Check · Its rulebook: Within your rules? → No, or unsure: Hands it to a person / Rings you or your team with the details so far; Yes → Save · Memory and log / Writes down what happened → Job done / Logged, and you get a summary; back to Think: "Not done yet: back for the next step".
- **The Small Business Guide to AI, "The Intake agent: one call becomes a booked job":** Start · Your phone line / Phone rings → Intake agent / Answers, says it's an AI, asks your questions, confirms name and number → Urgent? (Yes: Straight to a person / Rings you, or whoever is on call) → No → A job you take? (No: A polite no) → Yes → Intake agent · Your calendar / Finds an open slot (No slot fits? / Offers the next openings) → Intake agent · Your customer list / Books it, texts the customer, updates your customer list → You · Your phone and inbox / A "New job booked" text and a summary / You call back only if needed.
- **The Small Business Guide to AI, "Where everything lives":** Your customers / Call, text, email or fill a form, any hour. Answered by the agents. (requests in, answers out) · Your team / Sees everything that came in, approves drafts, picks up handoffs. (drafts in, OKs back) · You / A short daily summary, your OK on the big calls, a monthly review with us. (summaries, OKs) → The agent system / Built for you, yours to own if you want: Agents / intake, documents, follow-ups, scheduling; Memory / your business know-how and customer history; Rules and log / your limits, plus a record of every action taken → (reads and writes through connectors) Tools you already use / Calendar, customer list, email and phone, invoicing. You keep what already works. · (runs on it) Optional / A custom tool: a portal or dashboard, built for you and yours to own.

## Read wrong in the guides, kept as written (for Nate)

The brief says not to edit the guides' words. Each fix belongs in the PDF first, then the page.
1. **The Small Business Guide to AI, "Five agents most businesses start with"** heads a picture of **six** labelled agents (Intake, Documents, Follow-ups, Scheduling, Research, Security), and the section has no text of its own.
2. Same guide, page 10: **"etc.."** (two full stops).
3. Same guide, page 10: **"a tool (Software)"** capitalises Software.
4. Same guide, page 8 **repeats the table's header row** ("What we set up / Example: the Intake agent") where the table runs over the page break. I treated that as print and showed the table once (a deviation, below).

## Builder calls (come back for a yes or a change)

1. **Wide rows.** Rows of four or five cards, the four-step cycles and the AI guide's system diagram run to 56rem from `lg:`, past the 42rem reading column (still on its left edge); five cards in 42rem left "Checkpoints" no room.
2. **Coral fills became marks:** quick math's last box, the totals, the score's last band and the numbered markers are coral borders, figures or rings; Growing's "Built in" column is coral text under a coral head, not a tinted column.
3. **The compare cards' notes** ("You were the safety net.") use the site's one sanctioned italic, the coral Playfair aside; the PDF sets them in dark serif italic.
4. **Keeping's drafts-vs-sends dots:** `done` green, `muted-foreground`, coral. The PDF's middle dot is amber, which on the site would read as Step 3's ochre.
5. **The AI guide's two table heads** are set in the site's mono capitals, like the newer guides' tables; the PDF's are plain case (same words).
6. **Diagrams:** lines are never coral (#60), so where a PDF draws a coral branch line, its label and box carry the coral. The dashed coral ring round "Within your rules?" is gone; its "Check · Its rulebook" kicker sits over the diamond. No ambient motion in these diagrams, and no scroll reveal inside the article.
7. **Diagram plus figures** (Keeping's "same Tuesday" and Growing's "same evening" beside "What that's worth") stack, diagram first, rather than sitting side by side in the narrow column.
8. **Title accents:** the coral phrase is the guide's subject: "AI" (the board), "Keeping AI in Check", "Growing Your AI".
9. **The before-paint script** for asked-once (above), and **focus moves to the opened guide** with no new status line (no new copy written).
10. **"What to read next" tiles have no covers**, as the board draws them (the Guides page's tiles keep theirs).

## Deviations from the brief

- **The AI guide's repeated table header (page 8)** is shown once (print-only); the word check flags exactly those two lines.
- **The two newer guides' text came from a recognised-text layer**, not born-digital text; the brief expected "real text". It read cleanly (the word check confirms every line), and the emphasis came from the page pictures. Nothing was guessed: where words were missing from the layer (the flowcharts), I stopped and asked.
- **Before-shots:** the guide pages didn't exist, so the "before" is a markup baseline of what I touched.

## Docs touched

- `docs/decision-log.md`: row **#95**; unit 10 first under "Still open".
- `docs/03-site-architecture.md` 3.13: the sitemap row and the guide pages paragraph.
- `docs/04-ux-spec.md` 4.22: §Live components, `/guides/[slug]`.
- `docs/05-business-rules.md` 3.10: §1.8 the guide door on each guide's page; §4.1 the pages' words trace to #95, the PDFs and the board.
- `docs/06-taxonomy.md` 3.17: §6 the routes and IDs; §7 the guide pictures' folder and names; §8 the names.
- `docs/07-technical-spec.md` 3.0.7: the gate and what search engines receive; the tree.

## For Nate

- **Review the DRAFT lines, the flowchart words and the builder calls**, then open the PR from `v4/10-guide-pages` **into `sprint/v4`**.
- **The four things that read wrong** in the guides (above) want a fix in the PDFs first; the pages follow.
- **Still owed from unit 09:** redeploy `scripts/inbound-leads.gs` (the #94 version) before the V4 launch merge.
- **Until the later units land:**
  - the pop-up can appear on a guide page (it steps aside while the box's form is on screen); unit 11 keeps it off;
  - nothing in the header, menu or footer links to `/guides` yet (unit 12).
- **Recommended next (not this sprint):** a sitemap and paywalled-content search markup for the gated text.
