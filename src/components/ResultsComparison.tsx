import React, { useState } from 'react';
import { BEFORE_AFTER_ITEMS } from '../data/agencyData';
import { XCircle, CheckCircle2, ArrowRight, Sparkles, Layers } from 'lucide-react';
import { WebPointLogoIcon } from './Logo';

export const ResultsComparison: React.FC<{ onOpenProjectModal: () => void }> = ({ onOpenProjectModal }) => {
  return (
    <section className="py-20 md:py-32 bg-[#FAF8F2] relative border-t border-[#E8E2D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FCF4E1] border border-[#E8E2D8] text-[#C8242B] text-xs font-extrabold tracking-widest uppercase mb-4">
            <Layers className="w-3.5 h-3.5" />
            <span>TRANSFORMATION MATRIX</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#171717] tracking-tight mb-4">
            The Difference of Intentional Store Architecture
          </h2>

          <p className="text-base sm:text-lg text-[#242424]/80 font-normal">
            Why amateur stores get ignored, and how WebPoint builds commercial authority from day one.
          </p>
        </div>

        {/* Side-by-Side Comparison Container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Left Column: Before WebPoint (Amateur / Generic Template) */}
          <div className="rounded-3xl p-6 sm:p-8 bg-white border border-[#E8E2D8] shadow-xs flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 px-4 py-1.5 bg-[#FAF8F2] border-b border-l border-[#E8E2D8] text-xs font-bold text-[#242424]/70 rounded-bl-xl">
              Generic Store Attempt
            </div>

            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-200 flex items-center justify-center text-red-600">
                  <XCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#171717]">Before WebPoint</h3>
                  <p className="text-xs text-[#242424]/60">Default templates & rushed setups</p>
                </div>
              </div>

              <div className="space-y-4">
                {BEFORE_AFTER_ITEMS.before.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-[#FAF8F2] border border-[#E8E2D8]/60 flex items-start gap-3">
                    <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-[#171717]">{item.title}</p>
                      <p className="text-xs text-[#242424]/70 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#E8E2D8] text-xs text-[#242424]/60 italic">
              Result: High bounce rates, low customer trust, abandoned carts.
            </div>
          </div>

          {/* Right Column: After WebPoint (Commercial Brand Standard) */}
          <div className="rounded-3xl p-6 sm:p-8 bg-[#FCF4E1] border-2 border-[#C8242B] shadow-md flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 px-4 py-1.5 bg-[#C8242B] text-[#FCF4E1] text-xs font-extrabold rounded-bl-xl uppercase tracking-wider shadow-2xs">
              WebPoint Architecture
            </div>

            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#C8242B] flex items-center justify-center text-[#FCF4E1] shadow-2xs">
                  <WebPointLogoIcon size={22} variant="cream" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#171717]">After WebPoint</h3>
                  <p className="text-xs text-[#C8242B] font-semibold">Engineered for retail trust & conversions</p>
                </div>
              </div>

              <div className="space-y-4">
                {BEFORE_AFTER_ITEMS.after.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-white border border-[#E8E2D8] flex items-start gap-3 shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-[#C8242B] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-[#171717]">{item.title}</p>
                      <p className="text-xs text-[#242424]/80 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#E8E2D8] flex items-center justify-between">
              <span className="text-xs font-bold text-[#171717]">
                Ready to upgrade your store concept?
              </span>
              <button
                onClick={onOpenProjectModal}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#C8242B] hover:bg-[#b01e24] text-[#FCF4E1] text-xs font-bold uppercase tracking-widest rounded-full shadow-md cursor-pointer"
              >
                <span>Build Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ResultsComparison;
