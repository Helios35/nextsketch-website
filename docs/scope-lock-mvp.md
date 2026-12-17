# NextSketch MVP — Direction (Re-Lock)

**Date:** 2026-06-22 · **Status:** Locked: **partially superseded 2026-07-06 and 2026-10-14** (see banners); the OG image it lists under launch-readiness shipped 2026-12-10 (decision-log #99)

> **Supersession note (2026-07-06, decision-log #13–#14).** The "Out — deferred (returns later)" bucket below is superseded: the multi-section revival is now **confirmed** — five sections (Manifesto, Services, Process, About, Final CTA) join the hero, designed against the hero-derived design system (`04-ux-spec.md` v3.0). The **light theme + handwritten sketch accents are retired for good** (they do not "return later"); gold is the only accent, all other accent colors orphaned (#14). Sections not in the #13 set (work grid, testimonials, who-it's-for, FAQ, nav/footer) are retired, not deferred. The lead pipeline, launch bar, and "Out — for good" cuts below are unchanged and still binding.

> **Supersession note (2026-12-17, decision-log #101).** The lead pipeline below (the Google Sheet as the record, the Asana mirror, Resend's auto-reply and alert) is superseded: every lead goes to its HubSpot form, **HubSpot alone decides success**, and HubSpot's own workflows and notifications send every follow-up. The site sends no email. The honesty rule stands: it never reports success unless HubSpot accepted the lead. No database, and still the one lead endpoint (#8).

> **Supersession note (2026-10-14, decision-log #47 to #50).** The look described below and in the 2026-07-06 note is superseded; the scope is not. The site is rebranded to the fin design system's Zen Linen theme, **dark only** with no theme toggle (#47). **Coral `#F26A4B` replaces gold as the one accent** under the same rule (#47 supersedes #14), so the 2026-07-06 note's "gold is the only accent" now reads coral. **Type is Inter + Playfair Display + JetBrains Mono** (#47), so "Space Grotesk + JetBrains Mono" below is retired. Corners follow fin's radius scale (#48), the logo is recoloured, not reshaped (#49), and the hero plays the fin-palette sketch footage, faded out on every edge (#50). The rebrand is visual only: every word, route and the modal are unchanged, and the lead pipeline, the launch bar and the "Out, for good" cuts stand as the 2026-07-06 note left them.
**Purpose:** Confirming the locked direction for the NextSketch MVP after the 2026-06-14 pivot and the Sprint 03 doc audit — so the next build sprint starts from an agreed base. This is the plan, not a question list.

> The doc stack (`docs/00–08` + `decision-log.md`) now matches the live build. This one-pager is the agreed scope base; the working plan (in the workspace) carries the sequence, shortcuts, and open items.

## What we're building

A **single dark cinematic landing hero** that is itself the proof of capability — fast, product-like, in **Space Grotesk + JetBrains Mono** — with a **two-door qualification modal** as the only structured lead path. The modal opens to a low-friction **quick door** (name, email, what you need); the full four-question **qualifier** is one click away; the **off-ramp** turns "still exploring" visitors away honestly while offering an optional "stay in touch" capture.

Behind it runs a **durable lead pipeline**: every captured lead is written to the **Google Sheet** (the system of record), mirrored to a best-effort **Asana** task, and answered by an instant **auto-reply** plus a real-time **alert** to Nathan. The site **never reports success unless the lead is truly stored** — no fake success, no lost leads. **That honesty is the product.** There is **no database and no backend beyond the one lead endpoint — by design, for good.**

## In / Out

**In (live / as-built):**
- Single dark hero screen — wordmark, headline, supporting line, a capability strip naming the four services, one CTA.
- Two-door modal — quick door (primary) + four-question qualifier + capturing off-ramp.
- Lead pipeline — `POST /api/qualify` → Google Sheet (gates success) + best-effort Asana + Resend auto-reply & alert.
- Anti-bot honeypot + minimum-time guard; custom 404; analytics; banned-terms build gate.

**Out — deferred (returns later, preserved not deleted):**
- The eleven-section scrolling page (process, work, services cards, about, testimonials, FAQ, footer/nav). *Out because the single hero proves the bet without it* — its code is dormant, its copy preserved, and it comes back as its own scope lock post-launch.
- The light theme + handwritten sketch accents + stat strip; the Webflow→Vercel domain cutover (parked); rate limiting (only if abuse appears).

**Out — for good (cut):**
- Calendly / "book a call" / contact page · pricing · e-commerce · CMS · client portal.
- Any database, login, or second backend (the one lead route is the entire server). CRM / nurture sequences (since #100, post-MVP, the leads also reach HubSpot as the CRM; no sequences). Blog / newsletter.

## What this means for the build

The next sprint does **not** start with new features. It starts by **proving capture live**: set the lead-pipeline env vars in Vercel and run the both-doors smoke test — that closes the open go-live gate. Then launch-readiness (approve the draft email/modal copy, supply a self-hosted hero image + OG image, verify the Resend sending domain). The domain cutover is parked and owner-executed. "Live" means the production Vercel deployment passing that smoke test — not the `nextsketch.com` cutover.

## What happens next

1. I close the go-live gate: confirm the four Vercel env vars and run the production smoke test (both doors, off-ramp, forced-failure).
2. We run launch-readiness (copy approval + assets + sending-domain verification).
3. The domain cutover and any multi-section revival are separate, later, and each gets its own confirmation.

**If this matches your thinking, we're moving** — the next sprint sequences from here.
