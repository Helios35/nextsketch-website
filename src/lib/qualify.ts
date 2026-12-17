import type { LeadPayload } from "@/lib/schema";

export interface QualifyResult {
  ok: boolean;
}

/**
 * Submit seam for the call form, the waitlist band and the free guide
 * card: posts a validated entry to `POST /api/qualify`
 * (docs/07-technical-spec.md §API) and maps the response. Carries every
 * kind, discriminated by `LeadPayload["kind"]`: the call form
 * (decision-log #82), the waitlist band's email (#58) and the guide
 * card's name and email (#76). The contract every caller builds against
 * is unchanged: resolve `{ ok }` or throw, and the caller runs the Rule
 * 2.7 preserve-and-fallback on anything but `ok: true`.
 *
 * A non-2xx response resolves `{ ok: false }` (the server's honest
 * verdict — validation, or HubSpot refusing, failing or not answering in
 * time); a genuine network error throws and the caller's catch runs the
 * same fallback. The endpoint only reports `ok: true` once HubSpot has
 * accepted the entry (decision-log #101), so there is no fake success.
 * The lead ID the email-first form's step 2 needed retired with #82.
 *
 * **Every entry carries the page it was sent from** (decision-log #100):
 * the address and the title the visitor is on, which the server hands
 * to HubSpot as where the lead came from. Added here, at the one seam
 * every form submits through, so no form has to remember it.
 */
export async function submitQualification(
  payload: LeadPayload,
): Promise<QualifyResult> {
  const response = await fetch("/api/qualify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...payload,
      page: { url: window.location.href, title: document.title },
    }),
  });
  if (!response.ok) {
    return { ok: false };
  }
  const data: unknown = await response.json();
  if (typeof data !== "object" || data === null) return { ok: false };
  return { ok: (data as { ok?: unknown }).ok === true };
}
