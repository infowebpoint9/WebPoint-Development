import React from 'react';
import { 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  CreditCard, 
  Sparkles, 
  Lock,
  Globe,
  ShoppingBag,
  Layers
} from 'lucide-react';
import { WebPointLogoIcon } from './Logo';

interface MainOfferSectionProps {
  onOpenProjectModal: () => void;
}

export const MainOfferSection: React.FC<MainOfferSectionProps> = ({ onOpenProjectModal }) => {
  const inclusions = [
    { title: 'Professional Store Design', desc: 'Custom tailored storefront with modern UI and brand palette' },
    { title: '40+ Winning Products', desc: 'Pre-vetted high-demand items loaded with complete margins' },
    { title: 'High-Demand Product Selection', desc: 'Carefully curated for trending consumer appeal and repeat purchases' },
    { title: 'Free Domain Setup', desc: 'Full DNS assistance and secure SSL padlock connection' },
    { title: 'Custom Business Logo', desc: 'Vector logo and favicon tailored to your brand niche' },
    { title: 'Complete Product Listing', desc: 'Turnkey catalog with variants, inventory, and SKU setup' },
    { title: 'Product Images', desc: 'High-resolution optimized image galleries ready for display' },
    { title: 'Product Descriptions', desc: 'Formatted benefit-focused copy that highlights value points' },
    { title: 'Product Pricing Setup', desc: 'Calculated retail pricing structure for healthy gross profits' },
    { title: 'A–Z Guidance', desc: 'Post-delivery walkthrough of orders, payments, and dashboard' },
  ];

  return (
    <section id="pricing" className="py-20 md:py-32 bg-[#FCF4E1] relative border-t border-[#E8E2D8] overflow-hidden">
      {/* Background Accent Gradients */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C8242B]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#FAF8F2] rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#E8E2D8] text-[#C8242B] text-xs font-extrabold tracking-widest uppercase mb-4 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ALL-IN-ONE FLAGSHIP PACKAGE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#171717] tracking-tight mb-4 leading-tight">
            Everything Included. One Professional Store.
          </h2>

          <p className="text-base sm:text-lg text-[#242424]/80 font-normal">
            No fragmented add-ons, no hidden surprises. A complete commercial-grade Shopify store delivered in 24 hours with zero upfront risk.
          </p>
        </div>

        {/* Main Offer Card Container */}
        <div className="max-w-5xl mx-auto bg-white rounded-3xl border border-[#E8E2D8] shadow-lg overflow-hidden">
          
          {/* Top Trust Banner Bar */}
          <div className="bg-[#171717] text-[#FCF4E1] px-6 py-3.5 flex flex-wrap items-center justify-between gap-4 text-xs font-semibold">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Turnkey Dropshipping Setup</span>
            </div>
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-1.5 text-emerald-300">
                <ShieldCheck className="w-4 h-4" /> 0% Advance Payment
              </span>
              <span className="flex items-center gap-1.5 text-[#FCF4E1]/80">
                <Clock className="w-4 h-4 text-[#C8242B]" /> Ready Within 24 Hours
              </span>
            </div>
          </div>

          <div className="p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              
              {/* Left Column: 10 Inclusions Grid */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-[#FCF4E1] flex items-center justify-center">
                    <WebPointLogoIcon size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#171717]">Turnkey Deliverables Checklist</h3>
                    <p className="text-xs text-[#242424]/70">Everything configured and handed over completely ready</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                  {inclusions.map((item, idx) => (
                    <div 
                      key={idx} 
                      className="p-3 rounded-xl bg-[#FAF8F2] border border-[#E8E2D8] hover:border-[#C8242B]/30 transition-colors"
                    >
                      <div className="flex items-start gap-2.5">
                        <div className="w-4 h-4 rounded-full bg-[#C8242B] text-white flex items-center justify-center shrink-0 mt-0.5">
                          <CheckCircle2 className="w-3.5 h-3.5 fill-[#C8242B] text-white" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-[#171717]">{item.title}</p>
                          <p className="text-[11px] text-[#242424]/70 leading-tight mt-0.5">{item.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Pricing & Commitment Box */}
              <div className="lg:col-span-5 bg-[#FAF8F2] rounded-2xl p-6 sm:p-8 border border-[#E8E2D8] flex flex-col justify-between h-full text-center sm:text-left">
                
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold text-[#242424]/70 uppercase tracking-wider">Complete Package</span>
                    <span className="px-2.5 py-1 rounded-full bg-[#C8242B] text-[#FCF4E1] text-xs font-extrabold uppercase tracking-wide shadow-2xs">
                      50% OFF
                    </span>
                  </div>

                  {/* Price Display */}
                  <div className="flex items-baseline gap-3 mb-2 justify-center sm:justify-start">
                    <span className="text-4xl sm:text-5xl font-extrabold text-[#171717] tracking-tight">
                      ₹1,999
                    </span>
                    <span className="text-lg text-[#242424]/50 line-through font-semibold">
                      ₹3,999
                    </span>
                  </div>

                  <p className="text-xs text-[#242424]/75 mb-6">
                    All-inclusive one-time flat fee. No subscriptions or recurring design charges.
                  </p>

                  {/* Trust Highlights Checklist */}
                  <div className="space-y-2.5 mb-8 p-4 rounded-xl bg-white border border-[#E8E2D8] text-left">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#171717]">
                      <div className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center">
                        <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                      </div>
                      <span>0% Advance Payment</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-bold text-[#171717]">
                      <div className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center">
                        <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                      </div>
                      <span>Pay After Website Completion</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-bold text-[#171717]">
                      <div className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center">
                        <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                      </div>
                      <span>No Hidden Charges</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-bold text-[#171717]">
                      <div className="w-4 h-4 rounded-full bg-[#FCF4E1] flex items-center justify-center">
                        <Clock className="w-3 h-3 text-[#C8242B]" />
                      </div>
                      <span>Ready Within 24 Hours</span>
                    </div>
                  </div>
                </div>

                {/* Primary Conversion Button */}
                <button
                  id="pricing-cta-button"
                  onClick={onOpenProjectModal}
                  className="w-full py-4 px-6 bg-[#C8242B] hover:bg-[#b01e24] text-[#FCF4E1] font-extrabold text-xs sm:text-sm uppercase tracking-widest rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <span>Get My Store for ₹1,999</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>

                <p className="text-[11px] text-center text-[#242424]/60 mt-3 font-medium">
                  🔒 Zero payment required upfront. Review live before paying.
                </p>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default MainOfferSection;
