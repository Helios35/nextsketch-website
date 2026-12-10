# Build Note 60: Share Picture for Link Previews

**Date:** 2026-12-10 · **Branch:** `adhoc/share-picture` · **Base:** `main` @ `4b8ea88` (PR #69, after the V4 launch)
**Status:** COMPLETE, waiting on Nate's review. Every page now shares with the home hero's picture, cut to 1200 by 630 around the drawn "Customer calls" box, named by its full live address. Nothing a visitor sees on the site changed. All four gates green. No PR: Nate opens it, **into `main`**.
**Decision:** **#99**. Next free row **#100**, next build note **61**.
**Brief:** "Share Picture for Link Previews" (`V4-Sprint\brief-share-picture.md`, 2026-12-10), read after `brief-v4-00-sprint-rules.md` and build note 59.

---

## Pre-flight

- `main` fetched (`4b8ea88`, clean tree); `adhoc/share-picture` cut from it.
- Read: brief 00 (its rules and gates), build note 59 (the launch, the latest note on `main`), the decision log's "Still open" list, `docs/02-prd.md` N4 and open item 3, and the Next.js 16.2.9 metadata guides in `node_modules/next/dist/docs/` (`generate-metadata`, `opengraph-image`), plus the metadata resolver in `node_modules/next/dist/lib/metadata/` (below).
- **Why the box was blank:** the live pages carry no `og:` or `twitter:` tags at all (`curl https://www.nextsketch.com/`, 2026-12-10), only `<title>` and the description, so apps had a title and description and no picture.

## The share picture

**One version:** `public/share-picture.jpg`, **1200 by 630, 35,119 bytes**, baseline JPEG, quality 90, 4:2:0.

- **Source:** `public/hero-loop-poster.jpg` (1920 by 1080, the hero loop's first frame), untouched.
- **The box, measured** on the poster (bright pixels at 200/255 and above): the outline, its words and the hook run x 509 to 1237, y 322 to 614; centre (873, 468). A 5px stray mark sits on the poster's left edge at x 0 to 4, y 301 to 305.
- **The cut:** the largest 1200:630 window centred on the box that stays clear of that mark: **left 6, top 13, 1734 by 910** (90% of the frame's width, 84% of its height), resized to 1200 by 630 with lanczos3 (`sharp`, from the repo's `node_modules`). Nothing added: no words, no logo, no other picture.
- **Why centred:** apps that crop the edges or show a small square take the middle of the picture. In the 1200 by 630 file the box spans x 348 to 852 and y 213 to 415, so the middle square (x 285 to 915) holds the whole box with about 60px to spare on each side, and every wider crop holds more.

**In each preview shape** (a mock that draws the one file the way apps do, scaled to fill, edges cropped, centred; light and dark):

| Shape | Where apps use it | The box |
|---|---|---|
| 1.91 to 1, the whole picture (552 by 289, 360 by 189) | LinkedIn, Facebook, Slack's large card | Whole, centred |
| 2 to 1 (504 by 252) | X's large card | Whole |
| 16 to 9, 4 to 3, 3 to 2 | Other crops, a text-message bubble | Whole |
| Square, 160, 100, 80 and 64px | Slack's small card, WhatsApp, text thumbnails | Whole; at 64 to 100px the words are too small to read, the box still shows |

Screenshots: `.claude/share-picture-shots/cards.png` and `cards-dark.png` (gitignored, as every unit's shots have been).

## How the pages point to it

- **Set once in the root layout** (`src/app/layout.tsx`): `metadata.openGraph.images` with the picture's address, width, height, type and alt. No page sets its own `openGraph`, so every page inherits it (Next.js merges metadata shallowly: a page that set `openGraph` would replace the layout's whole).
- **Named in `src/content/copy.ts`:** `SITE.url` (`https://www.nextsketch.com`, the live host; the bare domain answers 308 to it) and `SHARE_PICTURE` (`path`, `width`, `height`, `type`, `alt`), with the cut's numbers in its comment so it can be redone.
- **The full live address on every deployment, previews included:** `https://www.nextsketch.com/share-picture.jpg`, built with `new URL(SHARE_PICTURE.path, SITE.url)`. Two Next.js routes were ruled out after reading its resolver (`lib/metadata/resolvers/resolve-opengraph.js` and `resolve-url.js`):
  - an `opengraph-image.jpg` file in `src/app/`: on a Vercel preview, Next.js resolves it against the preview's own address (`VERCEL_BRANCH_URL`) even when `metadataBase` is set, and apps cannot fetch from a preview (it sits behind the Vercel login);
  - a relative path with `metadataBase`: it does resolve to the live address today, but only because the same fallback skips non-file pictures; an absolute address does not depend on that.
- **What Next.js adds by itself:** each page's `og:title` and `og:description` from that page's own title and description (the words are unchanged; only the tags are new), and the `twitter:` tags from those, with `twitter:card` `summary_large_image` because a picture is set. **15 tags per page:** `og:title`, `og:description`, `og:image`, `og:image:type`, `og:image:width`, `og:image:height`, `og:image:alt`, `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`, `twitter:image:alt`, `twitter:image:type`, `twitter:image:width`, `twitter:image:height`.
- **A new picture takes a new file name** (apps keep a picture by its address), recorded in the runbook and the taxonomy.

## Checks

All against a production build (`next start`, :3100). Scripts live in the session scratchpad, never the repo.

1. **Nothing a visitor sees changed.** `main` built beside the branch (`git archive` into `.claude/base`, same `.env.local`), then every prerendered page compared: the markup with scripts removed, and the decoded page data (the RSC payload) with bundler ids normalised. **All 11 pages are identical apart from the 15 share tags** (Home, `/pricing`, the three step pages, `/guides`, the three guide pages, the 404, the global error page; the last carries no share tags, as it is not a page anyone shares). The favicon link is unchanged.
2. **Every route points to the picture by its full live address,** read as six link-preview bots would (Slack, LinkedIn, Facebook, iMessage, WhatsApp, X user agents): **11 of 11** (the ten routes above, an unknown address answering 404, and `/?v=2`). Each bot gets the same tags; `og:image` and `twitter:image` are `https://www.nextsketch.com/share-picture.jpg`, 1200 by 630, `image/jpeg`, with its alt; `twitter:card` is `summary_large_image`; `og:title` equals the page's `<title>`.
3. **The picture is served:** `/share-picture.jpg` answers 200 `image/jpeg`, 35,119 bytes, the same bytes as the repo's file.
4. **Anyone can load it from the live host.** Before the merge the live site has no `share-picture.jpg` (404, expected), so I checked the same path on a public file already there: `https://www.nextsketch.com/hero-loop-poster.jpg` answers 200 to an anonymous request with a Slackbot user agent, no login. Files in `public/` load from the live host without one; the new picture will too once it is merged.
5. **On the branch's preview** (`2d0f411`, Vercel `dpl_5LHSornA…`, READY), read through a 23-hour share link (created 2026-12-10, expires 2026-12-11 19:47; the token stays out of the repo) by the same six-bot checker: **11 of 11 routes** name `https://www.nextsketch.com/share-picture.jpg`, the same as locally. So the absolute address holds on a real Vercel preview build, where Next.js's own fallback would have used the preview's address. The preview serves `/share-picture.jpg` (200, the repo's bytes) to the share link, and **answers 302 to the Vercel login without it**: that is what an app would hit if the tags named the preview.

## Gates (final tree)

`npm run lint` ✓ · `npm run typecheck` ✓ · `npm run build` ✓ (no warnings) · `npm run banned-terms` ✓ (112 files scanned). The `main` baseline in `.claude/base` was deleted before linting.

## Docs touched

- `docs/decision-log.md`: row **#99**; the numbering paragraph (runs to #99, next #100); the "Still open" line "OG/social share image: still interim (#15)" removed; a "Resolved (2026-12-10, #99)" paragraph.
- `docs/02-prd.md` 3.6: N4's "OG image placeholder" is the share picture now, its status plain **CURRENT**; open question 3 closed.
- `docs/08-runbook.md` 2.10: new section "Share picture (link previews)": how to check it (page source, the picture in a private window, Slack, LinkedIn's Post Inspector, a text message), that apps keep an old preview for a while and `?v=2` on the link shows a fresh one, how to change the picture; a new failure mode row.
- `docs/06-taxonomy.md` 3.21: §7 names `share-picture.jpg`, `SHARE_PICTURE` and `SITE.url`.
- `docs/07-technical-spec.md` 3.3: the layout, `copy.ts` and `public/` entries.
- `docs/scope-lock-mvp.md`: its status line notes the OG image it lists under launch-readiness shipped (#99).
- Grepped `docs/`, `README.md` and the build notes for "OG", "share image", "social" and "og:": build notes 18 and 24 mention the open OG image as history and stay as written. No added doc line carries an em dash (the one dash on a changed line, in the numbering paragraph, was already there).

## DRAFT lines

- **The picture's alt text** (`og:image:alt`, `twitter:image:alt`): "Start: Customer calls, a hand-drawn box on a dark dotted grid". Screen readers in some apps read it; nothing on the site shows it.

## Builder calls (each waiting on a yes or a change)

1. **One picture, no app gets its own version.** No standard tag lets an app choose a square picture over a wide one (apps that list several take the first), so a second file would go unused. The one picture is cut so that the middle carries the box instead.
2. **The cut:** the largest 1200:630 window centred on the box (left 6, top 13, 1734 by 910), so the box fills about 80% of the middle square. A tighter cut would make the box bigger in small squares but crop more of the frame in wide previews.
3. **1200 by 630, quality 90, baseline JPEG, 35 KB:** the size LinkedIn and Facebook ask for; small enough for WhatsApp's limit; baseline rather than progressive for the oldest readers.
4. **The file name `share-picture.jpg`**, after the brief's name for it, in `public/` beside the poster.
5. **The large-picture card** (`twitter:card` `summary_large_image`, which Next.js sets once a picture is set): Slack and X show the picture large rather than as a small square.
6. **`og:title` and `og:description` per page** come from each page's own title and description (Next.js does this once `openGraph` is set). Same words; the brief's "don't change the title or description" holds.
7. **The live address is `https://www.nextsketch.com`**, the host that serves the site today (build note 59), rather than the bare domain, which answers 308 to it.
8. **Alt text added** (DRAFT above), for accessibility.

## Deviations from the brief

- **The link preview checker on the preview cannot draw the picture yet.** The preview's tags name the live address, as outcome 3 requires, and the live site has no `share-picture.jpg` until this merges, so any checker run on the preview reads the tags but finds no picture behind them. The picture itself was checked on the preview at its own address and in the shapes mock above.
- **I did not paste the preview's share link into a third-party checker** (such as opengraph.xyz): the link carries an access token to the deployment. My own checker read the preview through the share link the way the bots do (check 5). Once merged, LinkedIn's Post Inspector on the live site is the real check (Nate's list).
- **Screenshots** are in `.claude/share-picture-shots/` (gitignored), as every unit's have been, not committed with this note.

## Not checked

Real Slack, LinkedIn, iMessage, WhatsApp and email rendering (they need the picture live: Nate's list after the merge); Safari, Firefox, iOS and Android; apps that keep the old blank card until it expires or `?v=2` is added.

## For Nate

- **Open the PR from `adhoc/share-picture` into `main`.** Merging deploys production.
- **After it deploys:** open `https://www.nextsketch.com/share-picture.jpg` in a private window; post a page link in Slack (add `?v=2` if Slack shows the old blank card); run LinkedIn's Post Inspector; text the link to your phone.
- A yes or a change on the alt text and the builder calls above.
