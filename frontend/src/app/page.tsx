
import { MarketingNav } from "@/components/marketing/nav";
import { Hero } from "@/components/marketing/hero";
import { SectionReveal } from "@/components/marketing/section-reveal";

import {
  ExamStrip,
  Faq,
  FinalCta,
  Footer,
  StudyExperience,
  HowItWorks,
  InteractivePreview,
  Pricing,
  Testimonials,
} from "@/components/marketing/sections";

export default function Home() {
  return (
    <>
      <MarketingNav />

      <main>
        {/* I. Hero */}
        <SectionReveal>
          <Hero />
        </SectionReveal>

        {/* II. Examinations */}
        <SectionReveal>
          <ExamStrip />
        </SectionReveal>

        {/* III. How Kwado Works */}
        <SectionReveal>
          <HowItWorks />
        </SectionReveal>

        {/* IV. Interactive Preview */}
        <SectionReveal>
          <InteractivePreview />
        </SectionReveal>

        {/* V. AI Tutor */}
        <SectionReveal>
           <StudyExperience />
        </SectionReveal>


        {/* VIII. Pricing */}
        {/* <SectionReveal> */}
          <Pricing />
        {/* </SectionReveal> */}

        {/* IX. Testimonials */}
        <SectionReveal>
          <Testimonials />
        </SectionReveal>

        {/* X. FAQ */}
        <SectionReveal>
          <Faq />
        </SectionReveal>

        {/* XI. Final CTA */}
        <SectionReveal>
          <FinalCta />
        </SectionReveal>
      </main>

      <Footer />
    </>
  );
}
