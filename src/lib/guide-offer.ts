"use client";

import { useSyncExternalStore } from "react";

/**
 * **What the browser remembers about the free guide** (decision-log #76;
 * since #96, V4 unit 11, two keys, both browser storage, no cookie):
 *
 * - **For good, in `localStorage`** (`nextsketch:guide-offer`): whether
 *   the visitor has **signed up**, and how:
 *     • `downloaded`: a guide sign-up (the pop-up, the Guides page or a
 *       guide page's box);
 *     • `form`: a saved call request (the call form), so they already
 *       left a way to reach them.
 *   Either one ends the offer for good, on every page and every later
 *   visit (`isGuideSignedUp`), and opens every guide in full (#93, #95).
 * - **For this visit, in `sessionStorage`** (`nextsketch:guide-offer-visit`):
 *   `closed` once the visitor closes the card, which then shrinks to its
 *   corner strip for the rest of the visit. **A visit is a browser
 *   session:** `sessionStorage` lasts while the tab does (reloads
 *   included) and starts empty in a new one, so the card comes back,
 *   after a scroll, on the next visit (#96 replaces #76's "once per
 *   visitor").
 *
 * #76 kept a `closed` mark in `localStorage` for good. Under #96 it means
 * nothing (it is not a sign-up), and the pop-up clears it the first time
 * it runs (`forgetOldClose`), so a visitor who closed the old card is
 * offered the guide again.
 *
 * Nothing about the visitor is stored: these are flags, not tracking.
 * They never leave the browser, and no cookie is set (the site still
 * needs no cookie banner, docs/07-technical-spec.md). Where storage is
 * unavailable (a blocked or private context throws), module variables
 * stand in for the rest of that page's life.
 */
const KEY = "nextsketch:guide-offer";
const VISIT_KEY = "nextsketch:guide-offer-visit";
const EVENT = "nextsketch:guide-offer";

/** A sign-up, kept for good. */
export type GuideOfferMark = "downloaded" | "form";

/**
 * The storage key and the marks that mean "signed up", for a guide
 * page's pre-paint check (#95, `guide-gate.tsx`), which runs as a plain
 * inline script before React and so cannot call `isGuideSignedUp`.
 */
export const GUIDE_OFFER_KEY = KEY;
export const SIGNED_UP_MARKS: readonly GuideOfferMark[] = ["downloaded", "form"];

/** Before hydration there is no storage to read: treated as "not yet". */
export const GUIDE_OFFER_PENDING = "pending";

let memory: string | null = null;
let visitMemory: string | null = null;

function read(): string | null {
  try {
    return window.localStorage.getItem(KEY) ?? memory;
  } catch {
    return memory;
  }
}

function readVisit(): string | null {
  try {
    return window.sessionStorage.getItem(VISIT_KEY) ?? visitMemory;
  } catch {
    return visitMemory;
  }
}

function subscribe(onChange: () => void): () => void {
  // `storage` carries a sign-up made in another tab; the custom event a
  // change made in this one.
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

const changed = () => window.dispatchEvent(new Event(EVENT));

/** Record a sign-up, for good (see the marks above). */
export function markGuideOffer(mark: GuideOfferMark): void {
  memory = mark;
  try {
    window.localStorage.setItem(KEY, mark);
  } catch {
    // Storage refused: the module variable above still holds the mark.
  }
  changed();
}

/** The visitor closed the card: the strip, for the rest of this visit. */
export function closeGuideOffer(): void {
  visitMemory = "closed";
  try {
    window.sessionStorage.setItem(VISIT_KEY, "closed");
  } catch {
    // Storage refused: the module variable above still holds it.
  }
  changed();
}

/** The visitor opened the card again from the strip. */
export function reopenGuideOffer(): void {
  visitMemory = null;
  try {
    window.sessionStorage.removeItem(VISIT_KEY);
  } catch {
    // Nothing stored to clear.
  }
  changed();
}

/**
 * Clear #76's permanent `closed` mark, which #96 retired: a visitor who
 * closed the old card is offered the guide again. A sign-up mark is
 * never touched.
 */
export function forgetOldClose(): void {
  try {
    if (window.localStorage.getItem(KEY) === "closed") {
      window.localStorage.removeItem(KEY);
      changed();
    }
  } catch {
    // Storage refused: there is no old mark to clear.
  }
}

/**
 * The sign-up mark this browser holds: `null` for none,
 * `GUIDE_OFFER_PENDING` on the server and during hydration (so the card
 * never renders server-side), else the mark (an old `closed` until
 * `forgetOldClose` clears it).
 */
export function useGuideOfferMark(): string | null {
  return useSyncExternalStore(subscribe, read, () => GUIDE_OFFER_PENDING);
}

/**
 * Whether the visitor closed the card on this visit: `closed`, `null`,
 * or `GUIDE_OFFER_PENDING` on the server and during hydration.
 */
export function useGuideOfferVisit(): string | null {
  return useSyncExternalStore(subscribe, readVisit, () => GUIDE_OFFER_PENDING);
}

/**
 * **Asked once** (decision-log #93, V4 unit 09): has this visitor
 * already given a name and an email somewhere on the site? True for
 * `downloaded` (a guide sign-up anywhere) and `form` (a saved call
 * request). False for no mark, an old `closed`, and while the mark is
 * still pending. The pop-up, the Guides page's big card and the guide
 * pages' box all read it; it is the same browser mark, so nothing new is
 * stored.
 */
export function isGuideSignedUp(mark: string | null): boolean {
  return (SIGNED_UP_MARKS as readonly (string | null)[]).includes(mark);
}
