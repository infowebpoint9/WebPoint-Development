import React, { useState } from 'react';
import { SERVICES_DATA } from '../data/agencyData';
import { 
  Layout, 
  TrendingUp, 
  ShoppingBag, 
  Sparkles, 
  Globe, 
  Zap, 
  Smartphone, 
  Compass, 
  Check, 
  ArrowUpRight 
} from 'lucide-react';

interface ServicesSectionProps {
  onOpenProjectModal: () => void;
}

const iconMap: Record<string, React.ElementType> = {
  Layout,
  TrendingUp,
  ShoppingBag,
  Sparkles,
  Globe,
  Zap,
  Smartphone,
  Compass
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenProjectModal }) => {
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  return (
    <section id="services" className="py-20 md:py-32 bg-[#FAF8F2] relative border-t border-[#E8E2D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FCF4E1] border border-[#E8E2D8] text-[#C8242B] text-xs font-extrabold tracking-widest uppercase mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C8242B]" />
              <span>CORE CAPABILITIES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#171717] tracking-tight leading-tight">
              Everything You Need to Launch Your Shopify Store.
            </h2>
          </div>
          <p className="text-base text-[#242424]/75 max-w-md font-normal">
            Every deliverable is crafted in-house to make your ecommerce presence immediately credible, fast-loading, and prepared for customer traffic.
          </p>
        </div>

        {/* 8 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_DATA.map((service) => {
            const IconComponent = iconMap[service.icon] || Layout;
            const isHovered = activeCardId === service.id;

            return (
              <div
                key={service.id}
                onMouseEnter={() => setActiveCardId(service.id)}
                onMouseLeave={() => setActiveCardId(null)}
                className={`group relative rounded-2xl p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between border cursor-pointer ${
                  isHovered
                    ? 'bg-white border-[#C8242B] shadow-md -translate-y-1'
                    : 'bg-[#FCF4E1]/50 hover:bg-white border-[#E8E2D8]'
                }`}
                onClick={onOpenProjectModal}
              >
                <div>
                  {/* Top Row: Index Number & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono font-bold text-[#C8242B] tracking-wider px-2 py-0.5 rounded bg-[#FAF8F2] border border-[#E8E2D8]">
                      {service.number}
                    </span>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                      isHovered ? 'bg-[#C8242B] text-[#FCF4E1]' : 'bg-[#FAF8F2] text-[#171717] border border-[#E8E2D8]'
                    }`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg font-bold text-[#171717] tracking-tight mb-2.5 group-hover:text-[#C8242B] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#242424]/80 leading-relaxed mb-6 font-normal">
                    {service.description}
                  </p>
                </div>

                {/* Sub Features Checklist */}
                <div className="pt-4 border-t border-[#E8E2D8] space-y-2">
                  {service.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-[11px] text-[#242424]/85">
                      <Check className="w-3 h-3 text-[#C8242B] shrink-0" />
                      <span className="truncate">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Bottom Interactive Hover Indicator */}
                <div className="mt-4 pt-2 flex items-center justify-between text-xs font-bold text-[#C8242B] opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Included in ₹1,999</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;
