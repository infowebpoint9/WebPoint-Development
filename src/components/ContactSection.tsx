import React, { useState } from 'react';
import { ProjectFormData } from '../types';
import { 
  Send, 
  MessageSquare, 
  Mail, 
  Clock, 
  ShieldCheck, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight,
  PhoneCall
} from 'lucide-react';
import { WebPointLogoIcon } from './Logo';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<ProjectFormData>({
    fullName: '',
    whatsappNumber: '',
    emailAddress: '',
    businessName: '',
    niche: 'Fashion & Apparel',
    preferredPackage: '₹1,999 All-In-One Complete Store Package (50% Off)',
    message: '',
    domainRequired: true,
    readyToStart: 'Immediately (Within 24h)'
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const niches = [
    'Fashion & Apparel',
    'Beauty & Skincare',
    'Electronics & Audio',
    'Home & Lifestyle',
    'Fitness & Health',
    'Gadgets & Tech EDC',
    'Pet Supplies & Accessories',
    'Other / Custom Niche'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  const generateWhatsAppUrl = () => {
    const text = encodeURIComponent(
      `*New Project Request — WebPoint Development*\n` +
      `👤 *Name:* ${formData.fullName || 'Entrepreneur'}\n` +
      `📱 *WhatsApp:* ${formData.whatsappNumber || 'Not provided'}\n` +
      `📧 *Email:* ${formData.emailAddress || 'Not provided'}\n` +
      `🏷️ *Brand Name:* ${formData.businessName || 'To be decided'}\n` +
      `📦 *Niche:* ${formData.niche}\n` +
      `💰 *Package:* ${formData.preferredPackage}\n` +
      `💬 *Message:* ${formData.message || 'Ready to start with 0% advance.'}`
    );
    return `https://wa.me/?text=${text}`;
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-[#FAF8F2] relative border-t border-[#E8E2D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FCF4E1] border border-[#E8E2D8] text-[#C8242B] text-xs font-extrabold tracking-widest uppercase mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C8242B]" />
              <span>START YOUR ONBOARDING</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#171717] tracking-tight">
              Let’s Build Your Store.
            </h2>
          </div>
          <p className="text-base text-[#242424]/75 max-w-md font-normal">
            Fill out your basic preferences below. Our development team will review your requirements and reach out via WhatsApp within minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Form Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-[#E8E2D8] shadow-md relative">
            
            {submitted ? (
              <div className="text-center py-12 space-y-6 animate-in fade-in duration-300">
                <div className="w-16 h-16 rounded-2xl bg-[#FCF4E1] border border-[#E8E2D8] text-[#C8242B] mx-auto flex items-center justify-center shadow-xs">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div className="max-w-md mx-auto">
                  <h3 className="text-2xl font-bold text-[#171717] mb-2">
                    Project Request Received!
                  </h3>
                  <p className="text-sm text-[#242424]/80 leading-relaxed mb-6">
                    Thank you <strong>{formData.fullName || 'there'}</strong>. We have logged your request for the <strong>{formData.niche}</strong> store setup.
                  </p>

                  <div className="p-4 rounded-xl bg-[#FAF8F2] border border-[#E8E2D8] text-xs text-left mb-6 space-y-1.5">
                    <p><strong>Package:</strong> ₹1,999 Complete Store Setup</p>
                    <p><strong>Advance Payment:</strong> ₹0 (Pay only after review)</p>
                    <p><strong>Target Delivery:</strong> Within 24 Hours</p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={generateWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#C8242B] hover:bg-[#b01e24] text-[#FCF4E1] font-bold text-xs rounded-xl shadow-xs transition-colors"
                    >
                      <PhoneCall className="w-4 h-4" />
                      <span>Confirm on WhatsApp Instantly</span>
                    </a>

                    <button
                      onClick={() => setSubmitted(false)}
                      className="w-full sm:w-auto px-5 py-3.5 bg-[#FAF8F2] hover:bg-[#FCF4E1] text-[#171717] text-xs font-bold rounded-xl border border-[#E8E2D8] transition-colors"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#171717] mb-1.5 uppercase tracking-wider">
                      Full Name <span className="text-[#C8242B]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#E8E2D8] bg-[#FAF8F2] text-sm text-[#171717] focus:bg-white focus:outline-none focus:border-[#C8242B] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#171717] mb-1.5 uppercase tracking-wider">
                      WhatsApp Number <span className="text-[#C8242B]">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 98765 43210"
                      value={formData.whatsappNumber}
                      onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#E8E2D8] bg-[#FAF8F2] text-sm text-[#171717] focus:bg-white focus:outline-none focus:border-[#C8242B] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#171717] mb-1.5 uppercase tracking-wider">
                      Email Address <span className="text-[#C8242B]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. rahul@example.com"
                      value={formData.emailAddress}
                      onChange={(e) => setFormData({ ...formData, emailAddress: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#E8E2D8] bg-[#FAF8F2] text-sm text-[#171717] focus:bg-white focus:outline-none focus:border-[#C8242B] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#171717] mb-1.5 uppercase tracking-wider">
                      Business / Brand Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Noir Atelier (or To Be Decided)"
                      value={formData.businessName}
                      onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#E8E2D8] bg-[#FAF8F2] text-sm text-[#171717] focus:bg-white focus:outline-none focus:border-[#C8242B] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#171717] mb-1.5 uppercase tracking-wider">
                      Product Category / Niche <span className="text-[#C8242B]">*</span>
                    </label>
                    <select
                      value={formData.niche}
                      onChange={(e) => setFormData({ ...formData, niche: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#E8E2D8] bg-[#FAF8F2] text-sm text-[#171717] focus:bg-white focus:outline-none focus:border-[#C8242B] transition-colors"
                    >
                      {niches.map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#171717] mb-1.5 uppercase tracking-wider">
                      Selected Package
                    </label>
                    <input
                      type="text"
                      readOnly
                      value={formData.preferredPackage}
                      className="w-full px-4 py-3 rounded-xl border border-[#E8E2D8] bg-[#FCF4E1] text-xs font-bold text-[#C8242B] cursor-not-allowed"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#171717] mb-1.5 uppercase tracking-wider">
                    Additional Notes or Preferred Style (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about any specific reference store, favorite colors, or products you would like included..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#E8E2D8] bg-[#FAF8F2] text-sm text-[#171717] focus:bg-white focus:outline-none focus:border-[#C8242B] transition-colors resize-none"
                  />
                </div>

                {/* 0% Advance Guarantee Badge */}
                <div className="p-3.5 rounded-xl bg-[#FCF4E1] border border-[#E8E2D8] flex items-center justify-between text-xs font-bold text-[#171717]">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#C8242B]" />
                    <span>0% Advance Payment • Pay ₹1,999 Only After Review</span>
                  </div>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-white text-[#C8242B]">
                    Risk Free
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 px-6 bg-[#C8242B] hover:bg-[#b01e24] text-[#FCF4E1] font-extrabold text-xs sm:text-sm uppercase tracking-widest rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-75"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">Processing Request...</span>
                  ) : (
                    <>
                      <span>Send Project Request</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </button>

                <p className="text-[11px] text-center text-[#242424]/60">
                  By submitting, you agree to receive project updates via WhatsApp and Email. No spam guarantee.
                </p>

              </form>
            )}

          </div>

          {/* Right Column: Contact Information & Agency Details */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-6 sm:p-8 rounded-3xl bg-[#171717] text-[#FCF4E1] border border-[#242424] shadow-md">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#C8242B] flex items-center justify-center">
                  <WebPointLogoIcon size={22} variant="cream" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Direct Agency Contact</h3>
                  <p className="text-xs text-[#FCF4E1]/70">Fast human-first communication</p>
                </div>
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-[#242424] border border-[#333333] flex items-center justify-center shrink-0">
                    <MessageSquare className="w-4 h-4 text-[#C8242B]" />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#FCF4E1]/60 uppercase tracking-wider block font-mono">WhatsApp Support</span>
                    <a 
                      href="https://wa.me/?text=Hi%20WebPoint%20Development%2C%20I%20would%20like%20to%20connect%20with%20your%20team." 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs sm:text-sm font-semibold text-white hover:text-[#C8242B] transition-colors"
                    >
                      Instant WhatsApp Channel
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-[#242424] border border-[#333333] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-[#C8242B]" />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#FCF4E1]/60 uppercase tracking-wider block font-mono">Email Dispatch</span>
                    <span className="text-xs sm:text-sm font-semibold text-white">
                      hello@webpointdevelopment.com
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-[#242424] border border-[#333333] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4 text-[#C8242B]" />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#FCF4E1]/60 uppercase tracking-wider block font-mono">Business Operating Hours</span>
                    <span className="text-xs sm:text-sm font-semibold text-white block">
                      Monday – Saturday: 9:00 AM – 8:00 PM IST
                    </span>
                    <span className="text-[11px] text-[#FCF4E1]/60">24h turnaround active on all received requests</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#333333]">
                <a
                  href="https://wa.me/?text=Hi%20WebPoint%20Development%2C%20I%20would%20like%20to%20start%20my%20Shopify%20store."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 bg-[#242424] hover:bg-[#333333] text-[#FCF4E1] font-bold text-xs rounded-xl border border-[#333333] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#C8242B]" />
                  <span>Start Fast Chat via WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Turnaround Badge */}
            <div className="p-5 rounded-2xl bg-[#FCF4E1] border border-[#E8E2D8] flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#C8242B] text-white flex items-center justify-center shrink-0 shadow-2xs">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#171717]">Ready to Launch Your Brand?</h4>
                <p className="text-[11px] text-[#242424]/75 mt-0.5">
                  Over 40+ products, professional design, domain assistance and A–Z guidance included.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactSection;
