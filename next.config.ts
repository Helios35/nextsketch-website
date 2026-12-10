import type { NextConfig } from "next";

import { GUIDES } from "./src/content/guide";
import { STEP_ROUTES } from "./src/lib/types";

const nextConfig: NextConfig = {
  /*
   * The two old service routes redirect for good to Step 3, Agentic
   * Systems (decision-log #88, V4 unit 05; sprint decision D15), where
   * building and finishing products now live. Permanent, so the status
   * is 308 and search engines move the old pages' standing to Step 3.
   * Redirects run before the filesystem, and the two old page files are
   * gone. A query string is carried over; the browser keeps a fragment
   * (an old block anchor like `#new-product`) and, finding no such id on
   * Step 3, opens the page at the top, with no error. Config only, no
   * new backend (#8).
   */
  async redirects() {
    return ["/services/agentic-system", "/services/product"].map((source) => ({
      source,
      destination: STEP_ROUTES[3],
      permanent: true,
    }));
  },
  /*
   * The free guides (decision-log #76; every guide since #93). Each PDF
   * is served inline, so the email's link opens it in the browser, under
   * its clean name, so saving it gives "The Small Business Guide to
   * AI.pdf" (the site's own downloads name it the same way). Kept out of
   * search results: the guide is what a visitor gets for their name and
   * email. One entry per guide in `GUIDES`, so a new guide needs nothing
   * here.
   */
  async headers() {
    return GUIDES.map((guide) => ({
      source: guide.pdf,
      headers: [
        {
          key: "Content-Disposition",
          value: `inline; filename="${guide.downloadName}"`,
        },
        { key: "X-Robots-Tag", value: "noindex" },
      ],
    }));
  },
};

export default nextConfig;
