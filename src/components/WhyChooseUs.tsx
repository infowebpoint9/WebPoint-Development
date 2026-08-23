import React from 'react';
import { WHY_CHOOSE_US_ITEMS } from '../data/agencyData';
import { 
  ShieldCheck, 
  PackageCheck, 
  CreditCard, 
  Clock, 
  Smartphone, 
  Headphones, 
  ArrowRight 
} from 'lucide-react';

interface WhyChooseUsProps {
  onOpenProjectModal: () => void;
}

const iconMap: Record<string, React.ElementType> = {
  ShieldCheck,
  PackageCheck,
  CreditCard,
  Clock,
  Smartphone,
  Headphones
};

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ onOpenProjectModal }) => {
  return (
    <section id="why-us" className="py-20 md:py-32 bg-[#FAF8F2] relative border-t border-[#E8E2D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FCF4E1] border border-[#E8E2D8] text-[#C8242B] text-xs font-extrabold tracking-widest uppercase mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8242B]" />
            <span>THE WEBPOINT ADVANTAGE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#171717] tracking-tight mb-4">
            Why Entrepreneurs Choose WebPoint Development
          </h2>

          <p className="text-base sm:text-lg text-[#242424]/80 font-normal">
            We eliminate the technical hurdles and overpriced agency invoices with a clear, honest, and conversion-engineered store setup.
          </p>
        </div>

        {/* 6 Advantages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US_ITEMS.map((item, idx) => {
            const IconComponent = iconMap[item.icon] || ShieldCheck;

            return (
              <div
                key={idx}
                className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E8E2D8] hover:border-[#C8242B] shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#FCF4E1] border border-[#E8E2D8] flex items-center justify-center mb-6 group-hover:bg-[#C8242B] transition-colors">
                    <IconComponent className="w-6 h-6 text-[#C8242B] group-hover:text-[#FCF4E1] transition-colors" />
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#171717] tracking-tight mb-3">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#242424]/80 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E8E2D8] flex items-center justify-between text-xs font-bold text-[#242424]/60 group-hover:text-[#C8242B] transition-colors">
                  <span>Pillar 0{idx + 1}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C8242B] opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
