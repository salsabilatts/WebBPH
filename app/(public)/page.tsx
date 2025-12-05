import HeroSection from "@/components/landing/hero-section";
import StatsSection from "@/components/landing/stats-section";
import ServicesSection from "@/components/landing/services-section";
import BenefitsSection from "@/components/landing/benefits-section";
import WhyChooseSection from "@/components/landing/why-choose-section";
import TestimonialsSection from "@/components/landing/testimonials-section";
import FAQSection from "@/components/landing/faq-section";
import ContactSection from "@/components/landing/contact-section";

export default function LandingPage() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <BenefitsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
    </div>
  );
}
