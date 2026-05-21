import { Navbar, HeroSection, FeaturesSection, PricingSection, TestimonialsSection, CTASection, Footer } from '@/components/landing';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-nexus-bg">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <PricingSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  );
}
