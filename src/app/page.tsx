import { AboutSection } from "@/components/about-section";
import { FaqSection } from "@/components/faq-section";
import { FinalCtaSection } from "@/components/final-cta-section";
import { Hero } from "@/components/hero";
import { ManifestoSection } from "@/components/manifesto-section";
import { ServicesSection } from "@/components/services-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { WhatWeDoSection } from "@/components/what-we-do-section";
import { HOME_QUESTIONS } from "@/content/faq";

/**
 * The single scrolling page (Redesign Unit 02, decision-log #13),
 * restyled to fin's Zen Linen dark theme (decision-log #47). The hero
 * opens with the owner's looping footage, the only video on the site
 * (decision-log #46, 2026-10-05); the sections below sit on the page's
 * `background`, the same one the footer uses. Nav and footer mount
 * here, not in the layout, so the 404 renders without them.
 *
 * **V4 (decision-log #90, V4 unit 06): the V4 Home board's order.**
 * Hero (with the trust strip in it) → (01) What we do `#what-we-do`
 * (#91, V4 unit 07) → (02) What we build `#services` →
 * (03) Process mapping `#why`, with the phases on `#process` → (04)
 * About `#about` → (05) Questions `#faq` → (06) The next step `#start`
 * → footer. **(04) Who you work with** replaces About's content in V4
 * unit 08; until then About keeps its (04). Why and Process are one section
 * since #90 (narrowing #55); the levels band is gone (D8); the proof
 * band sits in the hero (narrowing #58); questions return at `#faq`
 * (#87's pattern). The waitlist band stays inside What we build (#58).
 *
 * **Work stays off** (#78): its files (`work-section.tsx`,
 * `work-rail.tsx`, `src/content/work.ts`, `public/work/`) stay on disk,
 * unused, for the case studies to come. The held sections of #13 (Fit,
 * Testimonials) stay dormant; FAQ came back as Questions.
 */
export default function Home() {
  return (
    <>
      <SiteNav />
      <main id="top" className="grow">
        <Hero />
        <WhatWeDoSection />
        <ServicesSection />
        <ManifestoSection />
        <AboutSection />
        <FaqSection
          id="faq"
          headingId="faq-headline"
          index={HOME_QUESTIONS.index}
          eyebrow={HOME_QUESTIONS.eyebrow}
          headline={HOME_QUESTIONS.headline}
          accentPhrase={HOME_QUESTIONS.accentPhrase}
          items={HOME_QUESTIONS.items}
          name="home-faq"
          className="w-full px-6 py-24 sm:px-8 sm:py-28 lg:px-16 lg:py-36"
        />
        <FinalCtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
