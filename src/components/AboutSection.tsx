import React from 'react';
import { WebPointLogoIcon } from './Logo';
import { Layers, ShieldCheck, Compass, CheckCircle2, ArrowRight } from 'lucide-react';

interface AboutSectionProps {
  onOpenProjectModal: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenProjectModal }) => {
  return (
    <section id="about" className="py-20 md:py-32 bg-[#FAF8F2] relative overflow-hidden">
      {/* Decorative subtle border line */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header Tag */}
        <div className="flex flex-col items-start mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FCF4E1] border border-[#E8E2D8] text-[#C8242B] text-xs font-extrabold tracking-widest uppercase mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8242B]" />
            <span>ABOUT WEBPOINT DEVELOPMENT</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#171717] tracking-tight max-w-3xl leading-[1.15]">
            Your Store Is More Than a Website.{' '}
            <span className="text-[#C8242B] italic font-editorial font-normal">It’s Your Brand.</span>
          </h2>
        </div>

        {/* Editorial 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Brand Composition & Editorial Abstract Asset */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl bg-[#FCF4E1] border border-[#E8E2D8] p-6 sm:p-10 overflow-hidden shadow-sm">
              
              {/* Geometric Graphic Accents */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#C8242B]/5 rounded-bl-full pointer-events-none" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#C8242B]/10 rounded-full blur-2xl pointer-events-none" />

              <div className="relative z-10 flex flex-col gap-6">
                
                {/* Central Brand Badge Composition */}
                <div className="flex items-center justify-between pb-6 border-b border-[#E8E2D8]">
                  <div className="w-16 h-16 rounded-2xl bg-[#C8242B] flex items-center justify-center shadow-md">
                    <WebPointLogoIcon size={38} variant="cream" />
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-[#C8242B] tracking-wider uppercase">ARCHITECTURAL UI</span>
                    <p className="text-xs text-[#242424]/70">Built for Conversion & Trust</p>
                  </div>
                </div>

                {/* Editorial Quote Box */}
                <blockquote className="font-editorial text-xl sm:text-2xl text-[#171717] italic leading-relaxed">
                  “A store that looks cheap will always struggle to sell. Real ecommerce success begins when a first-time visitor instantly feels safe entering their payment details.”
                </blockquote>

                {/* 3 Core Structural Foundations */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                  <div className="p-3.5 rounded-xl bg-white border border-[#E8E2D8]">
                    <div className="w-7 h-7 rounded-lg bg-[#FCF4E1] flex items-center justify-center mb-2">
                      <Layers className="w-3.5 h-3.5 text-[#C8242B]" />
                    </div>
                    <h4 className="text-xs font-bold text-[#171717]">Intentional UX</h4>
                    <p className="text-[11px] text-[#242424]/70 mt-0.5">Every pixel has a purpose</p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white border border-[#E8E2D8]">
                    <div className="w-7 h-7 rounded-lg bg-[#FCF4E1] flex items-center justify-center mb-2">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#C8242B]" />
                    </div>
                    <h4 className="text-xs font-bold text-[#171717]">Credible Signals</h4>
                    <p className="text-[11px] text-[#242424]/70 mt-0.5">Trust that converts</p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white border border-[#E8E2D8]">
                    <div className="w-7 h-7 rounded-lg bg-[#FCF4E1] flex items-center justify-center mb-2">
                      <Compass className="w-3.5 h-3.5 text-[#C8242B]" />
                    </div>
                    <h4 className="text-xs font-bold text-[#171717]">Turnkey Catalog</h4>
                    <p className="text-[11px] text-[#242424]/70 mt-0.5">40+ preloaded products</p>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Mission */}
          <div className="lg:col-span-6 flex flex-col items-start">
            
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#171717] tracking-tight mb-5">
              Bridging the gap between raw potential and commercial credibility.
            </h3>

            <p className="text-base text-[#242424]/85 leading-relaxed mb-6 font-normal">
              Most new dropshipping entrepreneurs fail before they even launch their first ad campaign — not because of bad advertising, but because their store looks like a hurried, untrustworthy template with broken layouts and copied manufacturer descriptions.
            </p>

            <p className="text-base text-[#242424]/85 leading-relaxed mb-8 font-normal">
              At <strong>WebPoint Development</strong>, we engineer complete, turnkey Shopify storefronts that look and behave like established, multi-million dollar retail brands. We handle the entire heavy lifting: structural design, 40+ high-demand product listings, brand logos, domain connectivity, and conversion optimization — so you can launch with confidence.
            </p>

            {/* Checklist items */}
            <div className="space-y-3.5 w-full mb-8">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[#C8242B]/10 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C8242B]" />
                </div>
                <p className="text-sm font-medium text-[#171717]">
                  <strong>Carefully structured layout:</strong> Designed to guide first-time visitors effortlessly toward checkout.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[#C8242B]/10 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C8242B]" />
                </div>
                <p className="text-sm font-medium text-[#171717]">
                  <strong>Curated 40+ winning catalog:</strong> Handpicked trending items complete with formatted media and selling copy.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[#C8242B]/10 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C8242B]" />
                </div>
                <p className="text-sm font-medium text-[#171717]">
                  <strong>100% Transparent risk-free partnership:</strong> 0% advance payment with full payment only after project review.
                </p>
              </div>
            </div>

            <button
              onClick={onOpenProjectModal}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#171717] hover:bg-[#C8242B] text-[#FCF4E1] font-bold text-xs uppercase tracking-widest rounded-full transition-all duration-200 group cursor-pointer shadow-md"
            >
              <span>Explore Our Process</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
