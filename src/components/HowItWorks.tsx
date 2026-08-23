import React, { useState } from 'react';
import { HOW_IT_WORKS_STEPS } from '../data/agencyData';
import { FileText, Cpu, CheckCircle2, Rocket, ArrowRight, Clock } from 'lucide-react';

interface HowItWorksProps {
  onOpenProjectModal: () => void;
}

const stepIcons = [FileText, Cpu, CheckCircle2, Rocket];

export const HowItWorks: React.FC<HowItWorksProps> = ({ onOpenProjectModal }) => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="process" className="py-20 md:py-32 bg-[#FAF8F2] relative border-t border-[#E8E2D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FCF4E1] border border-[#E8E2D8] text-[#C8242B] text-xs font-extrabold tracking-widest uppercase mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8242B]" />
            <span>TRANSPARENT 4-STEP TIMELINE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#171717] tracking-tight mb-4">
            How It Works
          </h2>

          <p className="text-base sm:text-lg text-[#242424]/80 font-normal">
            From initial business concept to live, operational storefront in 4 clear, risk-free steps.
          </p>
        </div>

        {/* Desktop Horizontal Timeline / Mobile Vertical Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
          
          {/* Connector Line (Desktop Only) */}
          <div className="hidden md:block absolute top-1/4 left-12 right-12 h-0.5 bg-[#E8E2D8] -z-0" />

          {HOW_IT_WORKS_STEPS.map((step, idx) => {
            const IconComp = stepIcons[idx] || FileText;
            const isSelected = activeStep === idx;

            return (
              <div
                key={step.step}
                onClick={() => setActiveStep(idx)}
                className={`relative z-10 rounded-2xl p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between border cursor-pointer ${
                  isSelected
                    ? 'bg-white border-[#C8242B] shadow-md -translate-y-1'
                    : 'bg-[#FCF4E1]/40 hover:bg-white border-[#E8E2D8]'
                }`}
              >
                <div>
                  {/* Step Badge & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono font-extrabold px-2.5 py-1 rounded-full bg-[#171717] text-[#FCF4E1]">
                      {step.step}
                    </span>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                      isSelected ? 'bg-[#C8242B] text-[#FCF4E1]' : 'bg-white border border-[#E8E2D8] text-[#171717]'
                    }`}>
                      <IconComp className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#C8242B] mb-2">
                    <Clock className="w-3 h-3" />
                    <span>{step.time}</span>
                  </div>

                  <h3 className="text-lg font-bold text-[#171717] mb-2.5">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-[#242424]/80 leading-relaxed mb-4">
                    {step.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E8E2D8] text-[11px] text-[#242424]/70 bg-[#FAF8F2] p-2.5 rounded-lg">
                  {step.details}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Assurance Bar */}
        <div className="mt-12 p-5 rounded-2xl bg-[#FCF4E1] border border-[#E8E2D8] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#C8242B] text-[#FCF4E1] flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#171717]">Zero Financial Risk Guarantee</p>
              <p className="text-xs text-[#242424]/75">No advance deposit required. Inspect your live store before making any payment.</p>
            </div>
          </div>

          <button
            onClick={onOpenProjectModal}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#171717] hover:bg-[#C8242B] text-[#FCF4E1] text-xs font-bold uppercase tracking-widest rounded-full transition-colors shrink-0 cursor-pointer"
          >
            <span>Start Step 01</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;
