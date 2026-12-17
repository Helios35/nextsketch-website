import { isIPv4 } from "node:net";

import { SITE } from "@/content/copy";
import { guideBySlug, UNNAMED_GUIDE, type Guide } from "@/content/guide";
import {
  HUBSPOT_FORM_IDS,
  HUBSPOT_LEAD_FORM,
  HUBSPOT_STEP_OPTIONS,
  hubSpotSubmitUrl,
} from "@/lib/hubspot";
import type { GuidePayload, LeadPayload } from "@/lib/schema";

/**
 * **HubSpot, the only lead destination** (decision-log #100, the brief
 * "Website forms to HubSpot", 2026-12-16; #101, the brief "HubSpot as
 * the only lead destination", 2026-12-17): every entry the site collects
 * (a guide sign-up from any of its forms, a call request, a waitlist
 * entry) is submitted to its HubSpot form, so HubSpot creates or updates
 * the contact and its lists, and HubSpot's own automation sends every
 * follow-up: the guide email, the call email and the alerts. The site
 * sends no email (#101).
 *
 * **Forms submission endpoint, not the contacts API** (#100's locked
 * decision, kept by #101): a submission to the form by portal ID and
 * form ID, unauthenticated, so no key exists anywhere. The
 * form-submission event is what HubSpot's lists and workflows trigger on.
 *
 * **HubSpot alone decides success** (#101). The route waits for this
 * and tells the visitor what HubSpot said: `true` only when HubSpot
 * accepted the submission (a 2xx). A refusal, an error or no answer in
 * time is logged for Vercel, never with the lead's values, and the
 * visitor gets the honest failure with their answers kept (Rule 2.7).
 * **The limit of "accepted"** (the brief's locked decision): HubSpot
 * answers before it checks a submission, so one it later files as spam,
 * or whose value it later drops, was still accepted. Reading the contact
 * back would need a key, so the site doesn't.
 *
 * **One person, one lead** (#83) is HubSpot's now: it matches contacts
 * by email, and whether a person gets an email again is each workflow's
 * enrollment setting, not site code.
 *
 * Server-only: imported by the route handler alone.
 */

/**
 * How long the visitor may wait for HubSpot (#101). Past this the
 * submission is abandoned and the visitor gets the honest failure, so a
 * slow or hung HubSpot never leaves them waiting without end. HubSpot
 * usually answers in well under a second; the bound is #100's, kept.
 */
const HUBSPOT_TIMEOUT_MS = 8_000;

/** Where the lead came from, as HubSpot's `context` takes it. */
export interface HubSpotContext {
  /** The visitor's HubSpot tracking cookie (`hubspotutk`), when the tracking code set one. */
  hutk?: string;
  /** The visitor's IP address (#101), which HubSpot uses to place the contact. */
  ipAddress?: string;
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
 * The guide a sign-up asked for (#93): the one its `guide` slug names,
 * or, when it names none (a page cached from before #93),
 * `UNNAMED_GUIDE`, The Small Business Guide to AI (#96). The schema
 * already refused an unknown slug.
 */
export function guideOf(payload: GuidePayload): Guide {
  return (payload.guide !== undefined && guideBySlug(payload.guide)) || UNNAMED_GUIDE;
}

/**
 * The name the visitor typed, split for HubSpot's First Name and Last
 * Name: the first word, and the rest, if there is any (#100, kept by
 * #101).
 */
function nameFields(name: string): HubSpotField[] {
  const words = name.trim().split(/\s+/);
  const first = words[0] ?? name;
  const last = words.slice(1).join(" ");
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
 * The HubSpot submission for an entry. Pure. The contact values the
 * visitor never sees ride as fields, each matched by a hidden field on
 * its form: `ns_lead_form` on all three, and on a guide sign-up the
 * guide's own title and download link from its entry in `GUIDES`, so a
 * new guide sends its own name and link with no change here.
 */
export function toHubSpotSubmission(
  payload: LeadPayload,
  context: HubSpotContext,
  submittedAt: number,
): HubSpotSubmission {
  const at = String(submittedAt);

  switch (payload.kind) {
    case "guide": {
      const guide = guideOf(payload);
      return {
        formId: HUBSPOT_FORM_IDS.guide,
        body: {
          submittedAt: at,
          fields: [
            field("email", payload.email),
            ...nameFields(payload.name),
            field("ns_lead_form", HUBSPOT_LEAD_FORM.guide),
            field("ns_guide_name", guide.title),
            field("ns_guide_link", guideLink(guide.pdf)),
          ],
          context,
        },
      };
    }
    case "call":
      return {
        formId: HUBSPOT_FORM_IDS.call,
        body: {
          submittedAt: at,
          fields: [
            field("email", payload.email),
            ...nameFields(payload.name),
            field("company", payload.company),
            field("step_of_interest", HUBSPOT_STEP_OPTIONS[payload.step]),
            ...(payload.details ? [field("message", payload.details)] : []),
            field("ns_lead_form", HUBSPOT_LEAD_FORM.call),
          ],
          context,
        },
      };
    case "waitlist":
      // The waitlist band asks only an email (#58); its form is Email
      // and a hidden Lead form (#101).
      return {
        formId: HUBSPOT_FORM_IDS.waitlist,
        body: {
          submittedAt: at,
          fields: [
            field("email", payload.email),
            field("ns_lead_form", HUBSPOT_LEAD_FORM.waitlist),
          ],
          context,
        },
      };
  }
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
 * A public IPv4 address: not private, loopback, link-local, shared
 * (carrier NAT), multicast, documentation or otherwise reserved. Those
 * place nobody, and HubSpot ignores or refuses them.
 */
function isPublicIPv4(ip: string): boolean {
  if (!isIPv4(ip)) return false;
  const [a = 0, b = 0, c = 0] = ip.split(".").map(Number);
  const reserved =
    a === 0 || // "this network"
    a === 10 || // private
    a === 127 || // loopback
    a >= 224 || // multicast and reserved
    (a === 100 && b >= 64 && b <= 127) || // shared (carrier NAT)
    (a === 169 && b === 254) || // link-local
    (a === 172 && b >= 16 && b <= 31) || // private
    (a === 192 && b === 168) || // private
    (a === 192 && b === 0 && (c === 0 || c === 2)) || // protocol assignments, documentation
    (a === 198 && (b === 18 || b === 19)) || // benchmarking
    (a === 198 && b === 51 && c === 100) || // documentation
    (a === 203 && b === 0 && c === 113); // documentation
  return !reserved;
}

/**
 * The visitor's IP address (#101), from `x-real-ip`: Vercel sets it on
 * every request from the address that connected to it, and doesn't take
 * it from the visitor, so it can't be forged (`x-forwarded-for` holds the
 * same; `@vercel/functions`' `ipAddress()` reads this one header, so no
 * package is added for it). **Only a public IPv4 address is sent.** The
 * site has no IPv6 address (www.nextsketch.com has no AAAA record, seen
 * 2026-12-17), so every visitor reaches it over IPv4. Whether HubSpot
 * takes an IPv6 address is undocumented, and a refused submission now
 * costs the visitor their lead, so one is left out rather than risked.
 */
function visitorIp(request: Request): string | undefined {
  const ip = request.headers.get("x-real-ip")?.trim();
  return ip && isPublicIPv4(ip) ? ip : undefined;
}

/**
 * Where the lead came from: the visitor's tracking cookie, which the
 * tracking code set on this site's own domain so it arrives with the
 * request; their IP address (#101); and the page address and title the
 * browser sent. A value HubSpot would refuse (a malformed token, address
 * or IP) is left out instead, because HubSpot refuses the whole
 * submission over one bad context value, and a refusal is now the
 * visitor's failure.
 */
export function hubSpotContextOf(
  request: Request,
  page: LeadPayload["page"],
): HubSpotContext {
  const context: HubSpotContext = {};
  const hutk = cookieValue(request.headers.get("cookie"), "hubspotutk");
  if (hutk && HUTK.test(hutk)) context.hutk = hutk;
  const ipAddress = visitorIp(request);
  if (ipAddress) context.ipAddress = ipAddress;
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
 * Submit an entry to its HubSpot form and say whether HubSpot accepted
 * it: `true` on a 2xx, `false` (logged) when HubSpot refused it, the
 * request failed or no answer came within `HUBSPOT_TIMEOUT_MS`. **Never
 * rejects**, so the route's verdict is always this boolean.
 */
export async function sendLeadToHubSpot(
  payload: LeadPayload,
  context: HubSpotContext,
): Promise<boolean> {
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
        `lead-hubspot: HubSpot refused the ${payload.kind} submission (${response.status}${errorTypes(reply)}). The visitor was shown the honest failure (Rule 2.7); the lead is not in HubSpot.`,
      );
      return false;
    }
    return true;
  } catch (error) {
    console.error(
      `lead-hubspot: the ${payload.kind} submission to HubSpot failed (${errMsg(error)}). The visitor was shown the honest failure (Rule 2.7); the lead is not in HubSpot.`,
    );
    return false;
  }
}
