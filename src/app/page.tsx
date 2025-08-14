import Header from '@/components/landing/header';
import HeroSection from '@/components/landing/hero-section';
import QuickProofSection from '@/components/landing/quick-proof-section';
import ProblemVisualizationSection from '@/components/landing/problem-visualization-section';
import ComparisonSection from '@/components/landing/comparison-section';
import HowItWorksSection from '@/components/landing/how-it-works-section';
import AboutSection from '@/components/landing/about-section';
import TestimonialsSection from '@/components/landing/testimonials-section';
import PricingSection from '@/components/landing/pricing-section';
import FaqSection from '@/components/landing/faq-section';
import UrgencySection from '@/components/landing/urgency-section';
import AnalysisFormSection from '@/components/landing/analysis-form-section';
import Footer from '@/components/landing/footer';
import StickyCTA from '@/components/landing/sticky-cta';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-body">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <QuickProofSection />
        <ProblemVisualizationSection />
        <ComparisonSection />
        <HowItWorksSection />
        <AboutSection />
        <TestimonialsSection />
        <PricingSection />
        <FaqSection />
        <UrgencySection />
        <AnalysisFormSection />
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
}
