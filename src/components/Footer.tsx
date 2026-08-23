import React from 'react';
import { Logo, WebPointLogoIcon } from './Logo';
import { PolicyType } from './PolicyModals';
import { ArrowUpRight, MessageSquare, PhoneCall, ShieldCheck, Mail, Heart } from 'lucide-react';

interface FooterProps {
  onOpenPolicy: (type: PolicyType) => void;
  onScrollToSection: (sectionId: string) => void;
  onOpenProjectModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenPolicy,
  onScrollToSection,
  onOpenProjectModal,
}) => {
  return (
    <footer className="bg-[#171717] text-[#FCF4E1] pt-16 pb-12 border-t border-[#242424] relative overflow-hidden">
      {/* Background Accent Subtle Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C8242B]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[#242424]">
          
          {/* Col 1: Brand Info & Mission */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <a href="#home" className="mb-4 inline-block">
              <Logo size={40} variant="cream" tagline />
            </a>

            <p className="text-sm text-[#FCF4E1]/80 leading-relaxed max-w-sm mb-6 font-normal">
              Building Professional Digital Stores for Modern Entrepreneurs.
            </p>

            <p className="text-xs text-[#FCF4E1]/60 leading-relaxed max-w-sm mb-8">
              We engineer turnkey Shopify dropshipping storefronts with 40+ curated products, custom visual branding, domain setup, and conversion architecture.
            </p>

            {/* Turnaround Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#242424] border border-[#333333] text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-[#FCF4E1] font-semibold">24h Express Turnaround Active</span>
            </div>
          </div>

          {/* Col 2: Company Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#C8242B]">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs text-[#FCF4E1]/80 font-medium">
              <li>
                <button
                  onClick={() => onScrollToSection('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('services')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('pricing')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Pricing
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Services */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#C8242B]">
              Services
            </h4>
            <ul className="space-y-2.5 text-xs text-[#FCF4E1]/80 font-medium">
              <li>
                <button
                  onClick={onOpenProjectModal}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Shopify Store Development
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenProjectModal}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  40+ Product Catalog Setup
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenProjectModal}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Custom Brand Identity & Logo
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenProjectModal}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Conversion Rate Optimization
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenProjectModal}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Domain & SSL Setup
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Support & WhatsApp */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#C8242B]">
              Support
            </h4>
            <ul className="space-y-2.5 text-xs text-[#FCF4E1]/80 font-medium">
              <li>
                <button
                  onClick={() => onScrollToSection('faq')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Help Desk
                </button>
              </li>
              <li>
                <a
                  href="https://wa.me/?text=Hi%20WebPoint%20Development%2C%20I%20have%20an%20inquiry."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#FCF4E1] hover:text-[#C8242B] transition-colors"
                >
                  <PhoneCall className="w-3 h-3 text-[#C8242B]" />
                  <span>WhatsApp Direct</span>
                </a>
              </li>
            </ul>

            <div className="pt-2">
              <button
                onClick={onOpenProjectModal}
                className="w-full py-2.5 px-3 bg-[#C8242B] hover:bg-[#b01e24] text-[#FCF4E1] text-xs font-bold rounded-lg shadow-xs transition-colors text-center cursor-pointer"
              >
                Launch for ₹1,999
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FCF4E1]/60 font-normal">
          <div>
            <p>© 2026 WebPoint Development. All rights reserved.</p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <button
              onClick={() => onOpenPolicy('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => onOpenPolicy('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms & Conditions
            </button>
            <button
              onClick={() => onOpenPolicy('refund')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Refund Policy
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
