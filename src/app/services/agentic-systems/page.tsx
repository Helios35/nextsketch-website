import type { Metadata } from "next";
import { ServicePage } from "@/components/service-page";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { STEP_PAGES } from "@/content/step-pages";

const PAGE = STEP_PAGES[3];

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
};

/**
 * `/services/agentic-systems`: Step 3, Agentic Systems (decision-log
 * **#88**, V4 unit 05; the route is call O1's, `STEP_ROUTES[3]`).
 *
 * The two old service routes, `/services/agentic-system` and
 * `/services/product`, redirect here for good (`next.config.ts`, sprint
 * decision D15): building and finishing products live on this page now.
 *
 * Structure, surface and every solved trap live in `<ServicePage>`,
 * which all three step pages share. Nav and footer mount here, not in
 * the layout, so the 404 keeps its own bare surface.
 *
 * Server component, prerendered to static HTML. Decision #8 holds.
 */
export default function AgenticSystems() {
  return (
    <>
      <SiteNav />
      <main className="grow">
        <ServicePage page={PAGE} />
      </main>
      <SiteFooter />
    </>
  );
}
