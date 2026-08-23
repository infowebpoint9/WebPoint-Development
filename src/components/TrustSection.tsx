import React from 'react';
import { TRUST_PILLARS } from '../data/agencyData';
import { ShieldCheck, Lock, CheckCircle2, MessageSquare, BadgeCheck } from 'lucide-react';
import { WebPointLogoIcon } from './Logo';

export const TrustSection: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-[#FCF4E1] relative border-t border-[#E8E2D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E8E2D8] text-[#C8242B] text-xs font-extrabold tracking-widest uppercase mb-4 shadow-2xs">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>ETHICAL PARTNERSHIP PROMISE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#171717] tracking-tight mb-4">
            Built for Entrepreneurs. Designed for Trust.
          </h2>

          <p className="text-base sm:text-lg text-[#242424]/80 font-normal">
            We operate with complete commercial clarity. No ambiguous scope, no unexpected fees, and no aggressive sales pressure.
          </p>
        </div>

        {/* 4 Trust Pillars Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {TRUST_PILLARS.map((pillar, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-7 rounded-2xl bg-white border border-[#E8E2D8] shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#FCF4E1] text-[#C8242B] border border-[#E8E2D8]">
                    {pillar.badge}
                  </span>
                  <BadgeCheck className="w-5 h-5 text-[#C8242B]" />
                </div>

                <h3 className="text-base sm:text-lg font-bold text-[#171717] mb-2">
                  {pillar.title}
                </h3>

                <p className="text-xs sm:text-[13px] text-[#242424]/80 leading-relaxed font-normal">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E8E2D8] flex items-center gap-1.5 text-[11px] font-semibold text-[#171717]">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>WebPoint Standard</span>
              </div>
            </div>
          ))}
        </div>

        {/* Highlighted Trust Banner */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#171717] text-[#FCF4E1] border border-[#242424] flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#C8242B] flex items-center justify-center shrink-0">
              <WebPointLogoIcon size={26} variant="cream" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-bold text-white">Our 0% Advance Guarantee</h4>
              <p className="text-xs sm:text-sm text-[#FCF4E1]/80 mt-0.5">
                We deliver and present your fully functional store before taking payment. If you are not satisfied, you owe nothing.
              </p>
            </div>
          </div>

          <div className="px-4 py-2 rounded-xl bg-[#242424] border border-[#333333] text-center shrink-0">
            <span className="text-[10px] text-[#FCF4E1]/70 block uppercase font-mono">Upfront Risk</span>
            <span className="text-lg font-extrabold text-emerald-400">₹0.00</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default TrustSection;
