import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustStrip from './components/TrustStrip';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import MainOfferSection from './components/MainOfferSection';
import HowItWorks from './components/HowItWorks';
import WhyChooseUs from './components/WhyChooseUs';
import TrustSection from './components/TrustSection';
import ResultsComparison from './components/ResultsComparison';
import FAQSection from './components/FAQSection';
import FinalCTA from './components/FinalCTA';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProjectEstimatorModal from './components/ProjectEstimatorModal';
import PolicyModal, { PolicyType } from './components/PolicyModals';
import { PhoneCall, ArrowUp } from 'lucide-react';

export default function App() {
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [policyModalType, setPolicyModalType] = useState<PolicyType>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAF8F2] text-[#171717] selection:bg-[#C8242B] selection:text-[#FCF4E1] flex flex-col justify-between relative">
      {/* Sticky Header Navigation */}
      <Navbar
        onOpenProjectModal={() => setIsProjectModalOpen(true)}
      />

      {/* Main Agency Content Flow */}
      <main id="main-content" className="flex-1">
        {/* 01. Hero Section with Interactive Mockup */}
        <Hero
          onOpenProjectModal={() => setIsProjectModalOpen(true)}
          onScrollToSection={scrollToSection}
        />

        {/* 02. Minimalist Trust Strip */}
        <TrustStrip />

        {/* 03. About & Brand Ethos Section */}
        <AboutSection
          onOpenProjectModal={() => setIsProjectModalOpen(true)}
        />

        {/* 04. 8 Core Services Grid */}
        <ServicesSection
          onOpenProjectModal={() => setIsProjectModalOpen(true)}
        />

        {/* 05. Flagship Main Offer Package (₹1,999 with 50% Off) */}
        <MainOfferSection
          onOpenProjectModal={() => setIsProjectModalOpen(true)}
        />

        {/* 06. 4-Step Process Timeline */}
        <HowItWorks
          onOpenProjectModal={() => setIsProjectModalOpen(true)}
        />

        {/* 07. Why Choose Us (6 Pillars) */}
        <WhyChooseUs
          onOpenProjectModal={() => setIsProjectModalOpen(true)}
        />

        {/* 09. Trust & Credibility Section */}
        <TrustSection />

        {/* 10. Transformation Matrix (Before vs After WebPoint) */}
        <ResultsComparison
          onOpenProjectModal={() => setIsProjectModalOpen(true)}
        />

        {/* 11. 10-Question Interactive FAQ Accordion */}
        <FAQSection />

        {/* 13. Full-Width Signature Brand Red Final CTA */}
        <FinalCTA
          onOpenProjectModal={() => setIsProjectModalOpen(true)}
        />

        {/* 14. Project Enquiry Form */}
        <ContactSection />
      </main>

      {/* 15. Large Editorial Agency Footer */}
      <Footer
        onOpenPolicy={(type) => setPolicyModalType(type)}
        onScrollToSection={scrollToSection}
        onOpenProjectModal={() => setIsProjectModalOpen(true)}
      />

      {/* Floating Action Button: Quick WhatsApp Support */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-2.5 items-end">
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-white border border-[#E8E2D8] text-[#171717] hover:text-[#C8242B] shadow-md flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        <a
          href="https://wa.me/?text=Hi%20WebPoint%20Development%2C%20I%20would%20like%20to%20know%20more%20about%20your%20Shopify%20store%20development."
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2.5 px-4 py-3 bg-[#171717] hover:bg-[#C8242B] text-[#FCF4E1] font-bold text-xs rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5"
          title="Chat with WebPoint Development on WhatsApp"
        >
          <div className="w-5 h-5 rounded-full bg-[#C8242B] group-hover:bg-white flex items-center justify-center text-white group-hover:text-[#C8242B] transition-colors">
            <PhoneCall className="w-3 h-3" />
          </div>
          <span className="hidden sm:inline">WhatsApp Support</span>
        </a>
      </div>

      {/* Quick Onboarding / Store Estimator Modal */}
      <ProjectEstimatorModal
        isOpen={isProjectModalOpen}
        onClose={() => setIsProjectModalOpen(false)}
      />

      {/* Legal Policy Modals */}
      <PolicyModal
        policyType={policyModalType}
        onClose={() => setPolicyModalType(null)}
      />
    </div>
  );
}
