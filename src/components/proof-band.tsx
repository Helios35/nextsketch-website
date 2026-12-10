import { ScrollReveal } from "@/components/scroll-reveal";
import { PROOF } from "@/content/copy";

/**
 * The proof band (decision-log **#58**): three short claims directly
 * under the hero, above Manifesto since the Work band came off (#78;
 * it sat above Work until then). A band, not a section, so it takes no
 * index, no heading, no anchor and no nav item, and the section order
 * (#13) is unchanged by it.
 *
 * Built from the system's own pieces and nothing new: the shared
 * gutter ladder, the coral list diamond (a list is where the accent
 * rules allow it), Inter at medium weight in linen. No hairline above
 * or below: the hero dissolves into the page on every edge (#50), and a
 * rule here would draw the seam that fade removes.
 *
 * **The trust strip sits in the hero since V4 unit 06 (#90)**, so it is
 * on the first screen with the headline instead of below it: the hero
 * renders it with `inHero` at the foot of its stage, over the footage,
 * and `/` no longer mounts the band on its own. In the hero the list
 * takes the over-video text shadow every text over the footage carries,
 * and the hero's load-time `rise-in` (after the supporting lines, at
 * 280ms) instead of `ScrollReveal`; the hero's own gutters replace the
 * band's. The list, its words and its diamonds are unchanged. Without
 * `inHero` it is the band as #58 shipped it (unused since #90).
 *
 * Server component.
 */
export function ProofBand({ inHero = false }: { inHero?: boolean }) {
  const list = (
    <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-10 sm:gap-y-3">
      {PROOF.map((item) => (
        <li
          key={item}
          className={`flex items-center gap-3 text-base font-medium text-foreground md:text-lg ${inHero ? "text-shadow-over-video" : ""}`}
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rotate-45 bg-brand"
          />
          {item}
        </li>
      ))}
    </ul>
  );
  if (inHero) {
    return (
      <div
        className="motion-safe:animate-rise-in"
        style={{ animationDelay: "280ms" }}
      >
        {list}
      </div>
    );
  }
  return (
    <div className="w-full px-6 py-8 sm:px-8 lg:px-16">
      <ScrollReveal>{list}</ScrollReveal>
    </div>
  );
}
