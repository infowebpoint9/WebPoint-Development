import React from 'react';
import { ArrowRight, PhoneCall, ShieldCheck, Clock, Check } from 'lucide-react';
import { WebPointLogoIcon } from './Logo';

interface FinalCTAProps {
  onOpenProjectModal: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenProjectModal }) => {
  return (
    <section className="relative py-20 md:py-28 bg-[#C8242B] text-[#FCF4E1] overflow-hidden">
      {/* Background Geometric Watermarks inspired by the WebPoint hexagon */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 opacity-10 pointer-events-none">
        <WebPointLogoIcon size={400} variant="white" />
      </div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 opacity-10 pointer-events-none">
        <WebPointLogoIcon size={350} variant="white" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Top Mini Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 border border-white/20 text-[#FCF4E1] text-xs font-extrabold tracking-widest uppercase mb-6 backdrop-blur-xs">
          <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
          <span>ZERO RISK • 24-HOUR TURNAROUND</span>
        </div>

        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
          Ready to Turn Your Idea Into a Professional Shopify Store?
        </h2>

        {/* Supporting Text */}
        <p className="text-base sm:text-lg lg:text-xl text-[#FCF4E1]/90 max-w-2xl mx-auto leading-relaxed mb-10 font-normal">
          Launch with a professionally designed storefront, complete product setup and brand-focused presentation.
        </p>

        {/* Dual CTAs with Editorial Pill Geometry */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <button
            id="final-cta-primary"
            onClick={onOpenProjectModal}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-9 py-4 bg-[#FCF4E1] hover:bg-white text-[#C8242B] font-extrabold text-xs sm:text-sm uppercase tracking-widest rounded-full shadow-2xl hover:shadow-3xl transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer group"
          >
            <span>Start My Store</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>

          <a
            href="https://wa.me/?text=Hi%20WebPoint%20Development%2C%20I%20want%20to%20start%20my%20Shopify%20store%20for%20%E2%82%B91%2C999."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-black/30 hover:bg-black/45 text-white font-bold text-xs sm:text-sm uppercase tracking-widest rounded-full border border-white/25 transition-colors cursor-pointer"
          >
            <PhoneCall className="w-4 h-4 text-[#FCF4E1]" />
            <span>WhatsApp Us</span>
          </a>
        </div>

        {/* 3 Value Reassurances */}
        <div className="pt-8 border-t border-white/20 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs font-semibold text-[#FCF4E1]/90">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-300" />
            <span>0% Advance Payment</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-emerald-300" />
            <span>Delivered in 24 Hours</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-300" />
            <span>Pay Only After Review</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default FinalCTA;
