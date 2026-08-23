import React from 'react';
import { 
  Store, 
  PackageCheck, 
  Sparkles, 
  Clock, 
  Compass, 
  ShieldCheck,
  Zap,
  CheckCircle2
} from 'lucide-react';

export const TrustStrip: React.FC = () => {
  const trustItems = [
    { label: 'Professional Shopify Development', icon: Store, tag: 'Official Engine' },
    { label: '40+ Winning Product Setup', icon: PackageCheck, tag: 'Pre-Vetted' },
    { label: 'Custom Brand Identity', icon: Sparkles, tag: 'Bespoke UI' },
    { label: '24-Hour Delivery Target', icon: Clock, tag: 'Express' },
    { label: 'A–Z Store Guidance', icon: Compass, tag: 'Post-Launch' },
  ];

  return (
    <section className="relative bg-[#242424] text-[#FCF4E1] border-y border-[#333333] py-4 sm:py-5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          
          {/* Left badge */}
          <div className="flex items-center gap-2.5 shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#FCF4E1]/80 font-bold">
              WebPoint Commercial Standards
            </span>
          </div>

          {/* Trust Items Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-6 w-full lg:w-auto items-center">
            {trustItems.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <div 
                  key={idx} 
                  className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#171717]/80 border border-[#333333] hover:border-[#C8242B]/50 transition-colors group"
                >
                  <div className="w-5 h-5 rounded-full bg-[#C8242B]/20 flex items-center justify-center shrink-0">
                    <IconComponent className="w-3 h-3 text-[#C8242B]" />
                  </div>
                  <div className="overflow-hidden">
                    <span className="text-xs font-semibold text-[#FCF4E1] tracking-tight block truncate group-hover:text-white transition-colors">
                      {item.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right guarantee */}
          <div className="hidden xl:flex items-center gap-2 shrink-0 px-3 py-1 bg-[#C8242B]/10 rounded-full border border-[#C8242B]/30 text-[#FCF4E1] text-[11px] font-bold">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C8242B]" />
            <span>0% Advance Pay</span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TrustStrip;
