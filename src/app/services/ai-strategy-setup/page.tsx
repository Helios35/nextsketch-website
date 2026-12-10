import type { Metadata } from "next";
import { ServicePage } from "@/components/service-page";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { STEP_PAGES } from "@/content/step-pages";

const PAGE = STEP_PAGES[1];

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
};

/**
 * `/services/ai-strategy-setup`: Step 1, AI Strategy & Setup (decision-log
 * **#88**, V4 unit 05; the route is call O1's, `STEP_ROUTES[1]`).
 *
 * Structure, surface and every solved trap live in `<ServicePage>`,
 * which all three step pages share. Nav and footer mount here, not in
 * the layout, so the 404 keeps its own bare surface.
 *
 * Server component, prerendered to static HTML. Decision #8 holds.
 */
export default function AiStrategySetup() {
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
