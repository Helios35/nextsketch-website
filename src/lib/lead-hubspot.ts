import { SITE } from "@/content/copy";
import {
  HUBSPOT_FORM_IDS,
  HUBSPOT_LEAD_FORM,
  HUBSPOT_STEP_OPTIONS,
  hubSpotSubmitUrl,
} from "@/lib/hubspot";
import { firstName, guideOf } from "@/lib/lead-format";
import type { LeadPayload, PersonPayload } from "@/lib/schema";

/**
 * **HubSpot hand-off** (decision-log #100, the brief "Website forms to
 * HubSpot", 2026-12-16): every call request and guide sign-up is also
 * submitted to its HubSpot form, so HubSpot creates or updates the
 * contact and its lists and future emails see a real form submission.
 *
 * **Forms submission endpoint, not the contacts API** (the brief's
 * locked decision): a submission to the form by portal ID and form ID,
 * unauthenticated, so no key exists anywhere. The form-submission event
 * is what HubSpot's lists and emails trigger on.
 *
 * **Best-effort, and never in the visitor's way.** The Google Sheet
 * still gates success (`lead-delivery.ts`): the route starts this beside
 * the Sheet write and hands it to `after()`, so the response never waits
 * on HubSpot. A refusal, an error or a timeout is logged for Vercel and
 * never shown; the visitor's guide or confirmation is exactly what it
 * was before HubSpot (outcome 7).
 *
 * Server-only: imported by the route handler alone.
 */

/** HubSpot is best-effort, bounded like Asana so a hung call can't hold the function. */
const HUBSPOT_TIMEOUT_MS = 8_000;

/** Where the lead came from, as HubSpot's `context` takes it (outcome 5). */
export interface HubSpotContext {
  /** The visitor's HubSpot tracking cookie (`hubspotutk`), when the tracking code set one. */
  hutk?: string;
  pageUri?: string;
  pageName?: string;
}

interface HubSpotField {
  objectTypeId: "0-1"; // the contact
  name: string;
  value: string;
}

/** One submission: which HubSpot form, and the body its endpoint takes. */
export interface HubSpotSubmission {
  formId: string;
  body: {
    submittedAt: string;
    fields: HubSpotField[];
    context: HubSpotContext;
  };
}

function field(name: string, value: string): HubSpotField {
  return { objectTypeId: "0-1", name, value };
}

/**
 * The name the visitor typed, split for HubSpot's First Name and Last
 * Name: the first word, as every greeting the site sends already uses
 * it (`firstName`), and the rest, if there is any.
 */
function nameFields(name: string): HubSpotField[] {
  const first = firstName(name);
  const last = name.trim().split(/\s+/).slice(1).join(" ");
  return last
    ? [field("firstname", first), field("lastname", last)]
    : [field("firstname", first)];
}

/**
 * A guide's download link as HubSpot keeps it (`ns_guide_link`): always
 * the live site's address, never the host the form was sent from, so
 * a link HubSpot emails out never points at a preview deploy.
 */
export function guideLink(pdf: string): string {
  return new URL(pdf, SITE.url).href;
}

/**
 * The HubSpot submission for a lead. Pure. The contact values the
 * visitor never sees (outcome 3) ride as fields: `ns_lead_form` on both
 * forms, and on a guide sign-up the guide's own title and download link
 * from its entry in `GUIDES`, so a new guide sends its own name and
 * link with no change here (outcome 4).
 */
export function toHubSpotSubmission(
  payload: PersonPayload,
  context: HubSpotContext,
  submittedAt: number,
): HubSpotSubmission {
  const contact = [field("email", payload.email), ...nameFields(payload.name)];
  const at = String(submittedAt);

  if (payload.kind === "guide") {
    const guide = guideOf(payload);
    return {
      formId: HUBSPOT_FORM_IDS.guide,
      body: {
        submittedAt: at,
        fields: [
          ...contact,
          field("ns_lead_form", HUBSPOT_LEAD_FORM.guide),
          field("ns_guide_name", guide.title),
          field("ns_guide_link", guideLink(guide.pdf)),
        ],
        context,
      },
    };
  }

  return {
    formId: HUBSPOT_FORM_IDS.call,
    body: {
      submittedAt: at,
      fields: [
        ...contact,
        field("company", payload.company),
        field("step_of_interest", HUBSPOT_STEP_OPTIONS[payload.step]),
        ...(payload.details ? [field("message", payload.details)] : []),
        field("ns_lead_form", HUBSPOT_LEAD_FORM.call),
      ],
      context,
    },
  };
}

/** HubSpot's visitor token is 32 hex characters; anything else would fail the submission. */
const HUTK = /^[a-f0-9]{32}$/i;

function cookieValue(header: string | null, name: string): string | undefined {
  if (!header) return undefined;
  for (const part of header.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) {
      try {
        return decodeURIComponent(rest.join("="));
      } catch {
        return undefined;
      }
    }
  }
  return undefined;
}

function isWebAddress(value: string): boolean {
  if (!URL.canParse(value)) return false;
  const { protocol } = new URL(value);
  return protocol === "https:" || protocol === "http:";
}

/**
 * Where the lead came from (outcome 5): the visitor's tracking cookie,
 * which the tracking code set on this site's own domain so it arrives
 * with the request, and the page address and title the browser sent.
 * A value HubSpot would refuse (a malformed token or address) is left
 * out instead, because HubSpot refuses the whole submission over one bad
 * context value.
 */
export function hubSpotContextOf(
  request: Request,
  page: LeadPayload["page"],
): HubSpotContext {
  const context: HubSpotContext = {};
  const hutk = cookieValue(request.headers.get("cookie"), "hubspotutk");
  if (hutk && HUTK.test(hutk)) context.hutk = hutk;
  if (page && isWebAddress(page.url)) context.pageUri = page.url;
  const title = page?.title.trim();
  if (title) context.pageName = title;
  return context;
}

/** HubSpot's error types from a refusal, for the log; never the values. */
function errorTypes(reply: unknown): string {
  const errors = (reply as { errors?: unknown } | null)?.errors;
  if (!Array.isArray(errors)) return "";
  const types = errors
    .map((e) => (e as { errorType?: unknown })?.errorType)
    .filter((t): t is string => typeof t === "string");
  return types.length > 0 ? `: ${[...new Set(types)].join(", ")}` : "";
}

function errMsg(reason: unknown): string {
  return reason instanceof Error ? `${reason.name}: ${reason.message}` : String(reason);
}

/**
 * Submit a lead to its HubSpot form. Resolves `true` when HubSpot took
 * it, `false` (logged) when it refused, failed or timed out. **Never
 * rejects**, so it can run in `after()` beside the Sheet with nothing to
 * catch. A waitlist entry has no HubSpot form and is not sent (#100).
 */
export async function sendLeadToHubSpot(
  payload: LeadPayload,
  context: HubSpotContext,
): Promise<boolean> {
  if (payload.kind === "waitlist") return true;
  try {
    const { formId, body } = toHubSpotSubmission(payload, context, Date.now());
    const response = await fetch(hubSpotSubmitUrl(formId), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(HUBSPOT_TIMEOUT_MS),
    });
    if (!response.ok) {
      const reply: unknown = await response.json().catch(() => null);
      console.error(
        `lead-hubspot: HubSpot refused the ${payload.kind} submission (${response.status}${errorTypes(reply)}). The Sheet and the visitor are unaffected; the lead is missing from HubSpot.`,
      );
      return false;
    }
    return true;
  } catch (error) {
    console.error(
      `lead-hubspot: the ${payload.kind} submission to HubSpot failed (${errMsg(error)}). The Sheet and the visitor are unaffected; the lead is missing from HubSpot.`,
    );
    return false;
  }
}
