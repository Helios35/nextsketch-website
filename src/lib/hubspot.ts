import type { StepChoice } from "@/lib/schema";

/**
 * **HubSpot, the CRM and the only lead destination** (decision-log #100,
 * the brief "Website forms to HubSpot", 2026-12-16; #101, "HubSpot as
 * the only lead destination", 2026-12-17). Every value here is public:
 * the portal ID is in the tracking code's own address on every page,
 * and a form ID only names where a submission goes. Nothing secret, so
 * nothing in env vars, and a preview deploy behaves like production
 * with no setup.
 *
 * The account is on HubSpot's `na1` data center (its tracking loader
 * says `data-hsjs-hublet="na1"`), so the tracking code and the form
 * submissions use the plain hosts, not the `-eu1` or `-na2` ones.
 */
export const HUBSPOT_PORTAL_ID = "52391494";

/**
 * The three HubSpot forms the site submits to, one per kind of entry
 * (the briefs' locked IDs). Every guide sign-up goes to the guide form,
 * whichever guide it is for; the guide's own name and link travel with
 * it (`ns_guide_name`, `ns_guide_link`), so a new guide needs no new
 * form. The waitlist band's entries go to their own form (#101).
 */
export const HUBSPOT_FORM_IDS = {
  /** "Keeping AI in Check Guide". */
  guide: "9f7017b5-fdc9-42c4-b74d-b9d17db4ba84",
  /** "Book a Call". */
  call: "cb17cbaf-57d0-41b1-bcd9-685400a1c3b6",
  /** "Website Waitlist" (#101): Email and a hidden Lead form. */
  waitlist: "15a1e8c5-0490-4377-bf86-e117eefc1ca0",
} as const;

/** HubSpot's tracking code for this portal, the address its install page gives. */
export const HUBSPOT_TRACKING_SRC = `https://js.hs-scripts.com/${HUBSPOT_PORTAL_ID}.js`;

/** The unauthenticated form submission endpoint: no key, nothing to leak. */
export function hubSpotSubmitUrl(formId: string): string {
  return `https://api.hsforms.com/submissions/v3/integration/submit/${HUBSPOT_PORTAL_ID}/${formId}`;
}

/**
 * `ns_lead_form`: which form brought the lead in. HubSpot's lists
 * filter on it (Guide downloads, Talk-to-us requests, Emailable leads),
 * so these values are what puts a website lead in the right lists.
 * They are the property's own option values; HubSpot refuses any other.
 * `website_waitlist` ("Website waitlist") was added for the waitlist
 * form (#101).
 */
export const HUBSPOT_LEAD_FORM = {
  guide: "website_guide",
  call: "website_talk_to_us",
  waitlist: "website_waitlist",
} as const;

/**
 * The call form's step answer as the Book a Call form's "Which step are
 * you looking at?" stores it (`step_of_interest`). HubSpot generated
 * these option values; the labels beside them match the site's own
 * step labels word for word ("Step 1 · AI Strategy & Setup"). If an
 * option is ever re-made in HubSpot its value changes, and this map has
 * to follow, or HubSpot refuses the submission (logged, and since #101
 * the visitor gets the honest failure).
 */
export const HUBSPOT_STEP_OPTIONS: Record<StepChoice, string> = {
  step_1: "q9zIz-uFYOP-iyAMWg3hc", // Step 1 · AI Strategy & Setup
  step_2: "zvyQJqh0gNEjaFMjrcX8j", // Step 2 · Internal Tool
  step_3: "_9W0IDXXDTlpxCBqAfWas", // Step 3 · Agentic Systems
  not_sure: "jS3zxGhQ_tFwMdveipyEG", // Not sure yet
};
