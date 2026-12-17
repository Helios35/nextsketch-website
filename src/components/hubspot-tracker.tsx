import Script from "next/script";
import { HUBSPOT_TRACKING_SRC } from "@/lib/hubspot";

/**
 * **HubSpot's tracking code on every page** (decision-log #100, outcome
 * 5). It sets the visitor's `hubspotutk` cookie on this site's domain,
 * which every lead's HubSpot submission then carries, so HubSpot ties
 * the lead to the visits before it.
 *
 * `afterInteractive` (next/script's default): it loads after the page
 * hydrates, never ahead of the page's own code, and nothing on the page
 * waits for it. Mounted once, in the root layout.
 *
 * **Page views count themselves.** Every link on the site is a plain
 * `<a>`, so each page is a full load and the tracking code records it
 * on its own. If client-side navigation (`next/link`) ever arrives, each
 * later page has to be pushed to HubSpot (`_hsq.push(["setPath", path])`,
 * then `["trackPageView"]`), or HubSpot only sees the first page.
 *
 * Every site form carries `data-hs-do-not-collect`, so the tracking
 * code's "collect data from website forms" never captures a form a
 * second time beside the server's own submission.
 */
export function HubSpotTracker() {
  return <Script id="hs-script-loader" src={HUBSPOT_TRACKING_SRC} strategy="afterInteractive" />;
}
