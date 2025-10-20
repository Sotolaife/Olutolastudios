import { Header } from '@/components/landing-page/header';
import { HeroSection } from '@/components/landing-page/hero-section';
import { StatsSection } from '@/components/landing-page/stats-section';
import { FounderSection } from '@/components/landing-page/founder-section';
import { ProblemSection } from '@/components/landing-page/problem-section';
import { FutureVisionSection } from '@/components/landing-page/future-vision-section';
import { BenefitsSection } from '@/components/landing-page/benefits-section';
import { VslSection } from '@/components/landing-page/vsl-section';
import { TestimonialsSection } from '@/components/landing-page/testimonials-section';
import { FaqSection } from '@/components/landing-page/faq-section';
import { LeadCaptureSection } from '@/components/landing-page/lead-capture-section';
import { StickyCta } from '@/components/landing-page/sticky-cta';
import { Footer } from '@/components/landing-page/footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-secondary text-foreground">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <StatsSection />
        <FounderSection />
        <ProblemSection />
        <FutureVisionSection />
        <BenefitsSection />
        <VslSection />
        <TestimonialsSection />
        <FaqSection />
        <LeadCaptureSection />
      </main>
      <StickyCta />
      <Footer />
    </div>
  );
}
