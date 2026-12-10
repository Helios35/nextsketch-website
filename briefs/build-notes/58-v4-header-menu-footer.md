# Build Note 58: V4 Unit 12, Header, Menu and Footer

**Date:** 2026-12-10 · **Branch:** `v4/12-chrome` · **Base:** `sprint/v4` @ `008f744` (unit 11 merged, PR #65)
**Status:** COMPLETE, waiting on Nate's review. The header's one button is Guides; the menu and the footer list seven plain links, Why, Services, Process, About, FAQ, Pricing and Guides. Every page is byte-identical outside its header and footer. All four gates green. No PR: Nate opens it, **into `sprint/v4`**.
**Decision:** **#97**. Next free row **#98**, next build note **59**.
**Brief:** "V4 Unit 12: Header, Menu and Footer" (2026-12-09).

---

## Pre-flight

- `sprint/v4` pulled (`008f744`); `v4/12-chrome` cut from it, clean tree.
- **Read:** brief 00, brief 12, build note 57, rows #22, #24, #26 and #78, `site-nav.tsx`, `site-footer.tsx`, `NAV` in `copy.ts`, and every reader of `NAV`.
- **The boards** (`01-home`, `01b-home-menu-open`): the same header, overlay and footer the site has, with Guides as the button and FAQ and Guides added to the list, word for word. Nothing else differs.
- **One thing the brief doesn't mention:** the step pages' own Pricing button (beside each step's button, #88) read `NAV.featured`, because that was Pricing. Swapping the header button would have turned it into a second Guides button, so it now reads `NAV.pricing`.
- **Before-shots:** the scrolled header, the open menu and the footer on Home and `/guides` at 360, 768, 1280 and 1920 (`.claude/v4-12-shots/before-*`, gitignored), and the prerendered HTML of every page.

## What shipped

### The item list, and where it lives

`NAV` in `src/content/copy.ts`, one list for the menu and the footer, as before:

| # | Label | Goes to |
|---|---|---|
| 1 | Why | `/#why` |
| 2 | Services | `/#services` |
| 3 | Process | `/#process` |
| 4 | About | `/#about` |
| 5 | FAQ | `/#faq` |
| 6 | Pricing | `/pricing` |
| 7 | Guides | `/guides` |

- Every href is root-relative (#23), so from any page the Home items go to those Home sections.
- Pricing and Guides are each **one object** (`PRICING_ITEM`, `GUIDES_ITEM`), shared by the list and the bar button, so labels and hrefs can't drift.
- **`NAV.featured`**, the bar's button, is Guides. **`NAV.pricing`** is the step pages' Pricing button.
- **The menu is plain text links**, the same `text-3xl` rows; its only button is Close (locked Dec 7). **The footer** maps the same list; the socials and the legal line are unchanged.

### The header

- The logo slot, **Guides** (the same `ghost` `compact` button Pricing was) and the menu button, at every width (#22).
- **On `/guides`, the Guides button is marked as the current page** (the brief's judgment call; I took its recommendation): `aria-current="page"`, and its hover fill (`accent`) at rest instead of `secondary`. A screen reader hears "current page"; the look is the button's own. On a guide page it's an ordinary link back to `/guides`.
- **It shows from 360px** (it hid below 375px; see builder call 1).

### The menu on a short screen

Seven `text-3xl` rows and the top row need about 550px. A phone held sideways (360px tall) couldn't show the last two, and the page behind the menu is scroll-locked, so they were out of reach (five items already overflowed there before this unit). The overlay now scrolls (`overflow-y-auto`). Where the items fit, nothing changes: same look, same motion.

## Verification

All against production builds (`next start`), in headless Chrome over CDP. Scripts in this session's scratchpad.

**Links, keyboard, screen reader, widths** (`chrome-check.mjs`, 56 of 56):

- **On Home, `/pricing`, `/guides`, a guide page and all three step pages:**
  - the header is Guides (to `/guides`) and the menu button, with no Pricing button;
  - Guides is marked current only on `/guides`;
  - the footer lists the seven, in order, with the table's hrefs;
  - the open menu lists the same seven as links, with Close its only button.
- **Every menu item lands where the table says,** from Home and from `/pricing`: the Home items scroll their section to the top (within 120px) with the menu closed; Pricing and Guides open their pages.
- **Keyboard:** the menu button opens it with Enter and focus lands on Close. Tab runs Close, Why, Services, Process, About, FAQ, Pricing, Guides, the logo, then wraps back to Close; Shift+Tab stays inside. Esc closes it and focus returns to the menu button.
- **Screen reader:** the open menu is a dialog named "Main" with all seven links in its tree.
- **Widths** (scrolled, so the bar carries the logo):

| Width | Logo ends | Guides | Menu button from the edge |
|---|---|---|---|
| 320 | 152 | hidden | 24 |
| 359 | 152 | hidden | 24 |
| 360 | 152 | at 199, 81px wide (47px clear) | 24 |
| 375 / 390 | 152 | at 214 / 229 | 24 |
| 768 | 160 | at 599 | 32 |
| 1024 / 1280 / 1920 | 192 | at 823 / 1079 / 1719 | 64 |

  No sideways scroll at any width; the menu button sits on its gutter.
- **A phone held sideways (740×360):** the open menu scrolls, and Guides scrolls into view.

**Unchanged:** every page's prerendered HTML against the build before this unit, with the site header and footer set aside: Home, `/pricing`, `/guides`, the three step pages, the three guide pages and the 404, **10 of 10 identical**. So the step pages' Pricing button and everything else on every page are untouched.

**Screenshots** (`.claude/v4-12-shots/`): `after-home-header-*`, `after-home-menu-*`, `after-home-footer-*`, and the same for `/guides` (its header shows the current state), at 360, 768, 1280 and 1920, beside the `before-*` set.

**Gates:** `npm run lint`, `npm run typecheck`, `npm run build`, `npm run banned-terms`, all green.

## DRAFT lines

None. Every label is the boards' ("FAQ", "Guides").

## Builder calls (come back for a yes or a change)

1. **The Guides button shows from 360px; the boards hid it below 375px.** The 375 gate was #26's, measured for the 112px Pricing button. Guides is 81px: scrolled at 360 it sits 47px clear of the logo with the menu button on its 24px gutter. The brief checks at 360 that "the Guides button never crowds the logo" and asks for the same layout at every width, so I showed it there. It still hides below 360, where at 320 it would close to 7px of the logo. Back to 375 is a one-class change if you prefer the board.
2. **The current-page look on `/guides`** is the button's hover fill at rest, plus `aria-current`. Something louder (a coral mark) is possible; I kept it quiet.
3. **The overlay scrolls on short screens** (above). It's a fix to the existing overlay, not a new look.

## Deviations from the brief

- **The step pages' Pricing button** now reads `NAV.pricing` instead of `NAV.featured` (same label and href), so the header swap doesn't change page content, which the brief rules out.

## Docs touched

- `docs/decision-log.md`: row **#97**; unit 12 first under "Still open".
- `docs/03-site-architecture.md` 3.14: navigation (the button, the seven items, the overlay).
- `docs/04-ux-spec.md` 4.24: "Nav" (the button and its current state, the 360 gate, the items, the scrolling overlay).
- `docs/06-taxonomy.md` 3.19: §6, the item set and order, `NAV.featured`, `NAV.pricing`.

## For Nate

- **Review the builder calls**, then open the PR from `v4/12-chrome` **into `sprint/v4`**.
- **Still owed from unit 09:** redeploy `scripts/inbound-leads.gs` (the #94 version) before the V4 launch merge, which is unit 13's.
