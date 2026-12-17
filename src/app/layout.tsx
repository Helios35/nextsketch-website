import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ApolloTracker } from "@/components/apollo-tracker";
import { GuideOffer } from "@/components/guide-offer";
import { HubSpotTracker } from "@/components/hubspot-tracker";
import { QualificationModalProvider } from "@/components/qualification-modal-provider";
import { SHARE_PICTURE, SITE } from "@/content/copy";
import "./globals.css";

/*
 * fin's three families (docs/04-ux-spec.md §Typography, decision-log
 * #47): Inter for the interface and every figure, Playfair Display for
 * display headings and the brand voice (its italic carries the hero's
 * supporting line), JetBrains Mono for labels. All variable fonts,
 * self-hosted at build by next/font: zero runtime requests to a font
 * CDN and no layout shift.
 */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

/*
 * The share picture (decision-log #99) is set here once, so every page
 * inherits it: no page sets its own `openGraph` (a page that did would
 * replace this one whole, since Next.js merges metadata shallowly).
 * Next.js fills each page's `og:title` and `og:description` from that
 * page's own title and description, and the `twitter:` tags from these,
 * with `summary_large_image` because a picture is set. The address is
 * absolute on purpose (see `SHARE_PICTURE`).
 */
export const metadata: Metadata = {
  title: SITE.title,
  description: SITE.description,
  openGraph: {
    images: [
      {
        url: new URL(SHARE_PICTURE.path, SITE.url).href,
        width: SHARE_PICTURE.width,
        height: SHARE_PICTURE.height,
        type: SHARE_PICTURE.type,
        alt: SHARE_PICTURE.alt,
      },
    ],
  },
};

/**
 * Root layout: the page surface (fin's dark `background`, the site's
 * only theme since decision-log #47), the fonts, the
 * qualification-modal provider (every CTA opens the modal) and the free
 * guide card (#76). Nav and footer are mounted per page, not here.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfairDisplay.variable} ${jetbrainsMono.variable} h-full bg-background antialiased`}
    >
      {/* The page surface lives on <html> (the canvas) so a fixed
          -z-10 page backdrop (the coral glow on /pricing and the service
          routes, page-glow.tsx) paints above it while staying below
          all in-flow content. */}
      <body className="flex min-h-full flex-col font-sans text-foreground">
        <QualificationModalProvider>
          {/* The free guide card (decision-log #76, #96): every route but
              /pricing, /guides and the guide pages, after a scroll, every
              visit until the visitor signs up; closed, a corner strip for
              the rest of the visit. Inside the provider so it can stay
              hidden while the form is open, and first in the document so
              the first Tab on a page reaches it (it renders nothing until
              it is due). */}
          <GuideOffer />
          {children}
        </QualificationModalProvider>
        {/* The trackers sit together for readability, but they mount
            differently: <Analytics /> is the first-party cookieless
            pageview tracker and renders here, <ApolloTracker />
            self-hoists into <head> (beforeInteractive) regardless of
            where it sits in this tree, and <HubSpotTracker /> (#100)
            loads HubSpot's tracking code after hydration. */}
        <Analytics />
        <ApolloTracker />
        <HubSpotTracker />
      </body>
    </html>
  );
}
