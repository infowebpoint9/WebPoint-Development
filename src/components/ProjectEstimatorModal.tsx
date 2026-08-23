import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  Smartphone, 
  Globe, 
  ShoppingBag, 
  PhoneCall,
  Lock
} from 'lucide-react';
import { WebPointLogoIcon } from './Logo';

interface ProjectEstimatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectEstimatorModal: React.FC<ProjectEstimatorModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [niche, setNiche] = useState('Fashion & Apparel');
  const [stylePreference, setStylePreference] = useState('Clean High-Contrast & Modern');
  const [hasDomain, setHasDomain] = useState<'need-assistance' | 'have-domain'>('need-assistance');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [contact, setContact] = useState({
    name: '',
    whatsapp: '',
    email: '',
    brandName: '',
    notes: '',
  });

  if (!isOpen) return null;

  const niches = [
    { name: 'Fashion & Apparel', icon: '👗', desc: 'Lookbooks, size swatches & clean aesthetic' },
    { name: 'Electronics & Audio', icon: '🎧', desc: 'Tech specs, high performance & dark accents' },
    { name: 'Beauty & Skincare', icon: '✨', desc: 'Ingredient badges, bundle builder & trust layout' },
    { name: 'Home & Lifestyle', icon: '🛋️', desc: 'Room showcase, Scandinavian warm styling' },
    { name: 'Fitness & Athletic', icon: '⚡', desc: 'High energy, quick add drawer & mobile sticky' },
    { name: 'Everyday Gadgets', icon: '📱', desc: 'Trending viral products, video mockups & quick checkout' },
  ];

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  const getWhatsAppLink = () => {
    const text = encodeURIComponent(
      `*New Project Onboarding — WebPoint Development*\n` +
      `👤 *Name:* ${contact.name || 'Entrepreneur'}\n` +
      `📱 *WhatsApp:* ${contact.whatsapp || 'Not provided'}\n` +
      `📧 *Email:* ${contact.email || 'Not provided'}\n` +
      `🏷️ *Brand Name:* ${contact.brandName || 'To Be Finalized'}\n` +
      `📦 *Selected Niche:* ${niche}\n` +
      `🎨 *Style:* ${stylePreference}\n` +
      `🌐 *Domain Status:* ${hasDomain === 'need-assistance' ? 'Need Free Assistance' : 'Have Existing Domain'}\n` +
      `💰 *Package:* Complete Setup (₹1,999 / 0% Advance)\n` +
      `📝 *Notes:* ${contact.notes || 'None'}`
    );
    return `https://wa.me/?text=${text}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-[#FAF8F2] w-full max-w-2xl rounded-3xl border border-[#E8E2D8] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="bg-[#171717] text-[#FCF4E1] px-6 py-4 flex items-center justify-between border-b border-[#242424]">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-[#C8242B] flex items-center justify-center">
              <WebPointLogoIcon size={16} variant="cream" />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">
                Start Your Shopify Store Project
              </h3>
              <p className="text-[11px] text-[#FCF4E1]/70">Turnkey Setup • 24h Delivery • 0% Advance</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[#242424] hover:bg-[#333333] text-[#FCF4E1] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {submitted ? (
            <div className="text-center py-8 space-y-5 animate-in fade-in duration-300">
              <div className="w-16 h-16 rounded-2xl bg-[#FCF4E1] border border-[#E8E2D8] text-[#C8242B] mx-auto flex items-center justify-center shadow-xs">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <h4 className="text-2xl font-bold text-[#171717]">Project Initiated Successfully!</h4>
                <p className="text-xs sm:text-sm text-[#242424]/80 mt-2 max-w-md mx-auto leading-relaxed">
                  We have queued your store setup for the <strong>{niche}</strong> category. Our senior developer will connect with you on WhatsApp within 15 minutes.
                </p>
              </div>

              {/* Summary Card */}
              <div className="p-4 rounded-2xl bg-white border border-[#E8E2D8] text-xs text-left max-w-md mx-auto space-y-2">
                <div className="flex justify-between py-1 border-b border-[#E8E2D8]/60">
                  <span className="text-[#242424]/70">Product Category:</span>
                  <strong className="text-[#171717]">{niche}</strong>
                </div>
                <div className="flex justify-between py-1 border-b border-[#E8E2D8]/60">
                  <span className="text-[#242424]/70">Curated Products:</span>
                  <strong className="text-[#171717]">40+ Winning Products</strong>
                </div>
                <div className="flex justify-between py-1 border-b border-[#E8E2D8]/60">
                  <span className="text-[#242424]/70">Package Fee:</span>
                  <strong className="text-[#C8242B]">₹1,999 Flat (50% Off)</strong>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[#242424]/70">Advance Due Now:</span>
                  <strong className="text-emerald-700 font-bold">₹0.00 (Pay After Live Review)</strong>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#C8242B] hover:bg-[#b01e24] text-[#FCF4E1] font-bold text-xs rounded-xl shadow-xs transition-colors"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Open WhatsApp Confirmation</span>
                </a>

                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-5 py-3.5 bg-[#FAF8F2] hover:bg-[#FCF4E1] text-[#171717] text-xs font-bold rounded-xl border border-[#E8E2D8]"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : step === 1 ? (
            <div className="space-y-6">
              
              {/* Step indicator */}
              <div className="flex items-center justify-between pb-3 border-b border-[#E8E2D8]">
                <span className="text-xs font-mono font-bold text-[#C8242B]">Step 1 of 2: Store Concept</span>
                <span className="text-xs text-[#242424]/60">Select Niche & Preferences</span>
              </div>

              {/* Niche Grid Selection */}
              <div>
                <label className="block text-xs font-bold text-[#171717] mb-2 uppercase tracking-wider">
                  Choose Your Product Niche:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {niches.map((item) => (
                    <div
                      key={item.name}
                      onClick={() => setNiche(item.name)}
                      className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center gap-3 ${
                        niche === item.name
                          ? 'bg-white border-[#C8242B] ring-1 ring-[#C8242B] shadow-xs'
                          : 'bg-white/60 border-[#E8E2D8] hover:bg-white'
                      }`}
                    >
                      <span className="text-xl">{item.icon}</span>
                      <div className="overflow-hidden">
                        <p className="text-xs font-bold text-[#171717] truncate">{item.name}</p>
                        <p className="text-[10px] text-[#242424]/60 truncate">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Domain & Branding Preferences */}
              <div className="space-y-3">
                <label className="block text-xs font-bold text-[#171717] uppercase tracking-wider">
                  Domain Setup Assistance:
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <div
                    onClick={() => setHasDomain('need-assistance')}
                    className={`p-3 rounded-xl border text-xs font-bold cursor-pointer flex items-center justify-between ${
                      hasDomain === 'need-assistance'
                        ? 'bg-white border-[#C8242B] text-[#C8242B]'
                        : 'bg-white/60 border-[#E8E2D8] text-[#171717]'
                    }`}
                  >
                    <span>Need Domain Setup</span>
                    {hasDomain === 'need-assistance' && <CheckCircle2 className="w-4 h-4 text-[#C8242B]" />}
                  </div>
                  <div
                    onClick={() => setHasDomain('have-domain')}
                    className={`p-3 rounded-xl border text-xs font-bold cursor-pointer flex items-center justify-between ${
                      hasDomain === 'have-domain'
                        ? 'bg-white border-[#C8242B] text-[#C8242B]'
                        : 'bg-white/60 border-[#E8E2D8] text-[#171717]'
                    }`}
                  >
                    <span>Have Existing Domain</span>
                    {hasDomain === 'have-domain' && <CheckCircle2 className="w-4 h-4 text-[#C8242B]" />}
                  </div>
                </div>
              </div>

              {/* Pricing Package Bar */}
              <div className="p-4 rounded-2xl bg-[#FCF4E1] border border-[#E8E2D8] flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#171717]">All-In-One Store Package</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-[#C8242B] text-[#FCF4E1] font-extrabold uppercase">
                      50% OFF
                    </span>
                  </div>
                  <p className="text-[11px] text-[#242424]/75 mt-0.5">Includes 40+ products, custom branding, domain & 24h delivery</p>
                </div>
                <div className="text-right">
                  <span className="text-lg font-extrabold text-[#171717]">₹1,999</span>
                  <span className="block text-[10px] text-emerald-700 font-bold">0% Advance</span>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-7 py-3.5 bg-[#C8242B] hover:bg-[#b01e24] text-[#FCF4E1] text-xs font-bold uppercase tracking-widest rounded-full shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <span>Continue to Step 2</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          ) : (
            <form onSubmit={handleFinalSubmit} className="space-y-4">
              
              <div className="flex items-center justify-between pb-3 border-b border-[#E8E2D8]">
                <span className="text-xs font-mono font-bold text-[#C8242B]">Step 2 of 2: Contact Details</span>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs text-[#242424]/70 hover:text-[#C8242B] underline"
                >
                  Back to Step 1
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#171717] mb-1">
                    Your Name <span className="text-[#C8242B]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ankit Verma"
                    value={contact.name}
                    onChange={(e) => setContact({ ...contact, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D8] bg-white text-xs text-[#171717] focus:outline-none focus:border-[#C8242B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#171717] mb-1">
                    WhatsApp Number <span className="text-[#C8242B]">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 98765 43210"
                    value={contact.whatsapp}
                    onChange={(e) => setContact({ ...contact, whatsapp: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D8] bg-white text-xs text-[#171717] focus:outline-none focus:border-[#C8242B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#171717] mb-1">
                    Email Address <span className="text-[#C8242B]">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. ankit@example.com"
                    value={contact.email}
                    onChange={(e) => setContact({ ...contact, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D8] bg-white text-xs text-[#171717] focus:outline-none focus:border-[#C8242B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#171717] mb-1">
                    Proposed Brand / Store Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Aurelia Living (or Not decided)"
                    value={contact.brandName}
                    onChange={(e) => setContact({ ...contact, brandName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D8] bg-white text-xs text-[#171717] focus:outline-none focus:border-[#C8242B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#171717] mb-1">
                  Specific Requests or Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Any particular products or colors you want us to incorporate..."
                  value={contact.notes}
                  onChange={(e) => setContact({ ...contact, notes: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D8] bg-white text-xs text-[#171717] focus:outline-none focus:border-[#C8242B] resize-none"
                />
              </div>

              {/* Reassurance pill */}
              <div className="p-3 rounded-xl bg-[#FCF4E1] border border-[#E8E2D8] flex items-center justify-between text-xs font-semibold text-[#171717]">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#C8242B]" />
                  <span>No payment required today. Pay ₹1,999 after completion.</span>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-3 bg-[#FAF8F2] hover:bg-[#FCF4E1] text-[#171717] text-xs font-bold rounded-xl border border-[#E8E2D8]"
                >
                  Back
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-3.5 px-6 bg-[#C8242B] hover:bg-[#b01e24] text-[#FCF4E1] text-xs font-bold uppercase tracking-widest rounded-full shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
                >
                  {loading ? (
                    <span>Submitting Onboarding...</span>
                  ) : (
                    <>
                      <span>Submit Store Request (₹1,999)</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
};

export default ProjectEstimatorModal;
