import React from 'react';
import { X, ShieldCheck, FileText, RefreshCw } from 'lucide-react';
import { WebPointLogoIcon } from './Logo';

export type PolicyType = 'privacy' | 'terms' | 'refund' | null;

interface PolicyModalProps {
  policyType: PolicyType;
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ policyType, onClose }) => {
  if (!policyType) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-[#FAF8F2] w-full max-w-2xl rounded-3xl border border-[#E8E2D8] shadow-2xl overflow-hidden max-h-[85vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-[#171717] text-[#FCF4E1] px-6 py-4 flex items-center justify-between border-b border-[#242424]">
          <div className="flex items-center gap-3">
            <WebPointLogoIcon size={20} variant="cream" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              {policyType === 'privacy' && 'Privacy Policy'}
              {policyType === 'terms' && 'Terms & Conditions'}
              {policyType === 'refund' && 'Refund & Satisfaction Policy'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[#242424] hover:bg-[#333333] text-[#FCF4E1] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-[#242424]/85 leading-relaxed font-normal">
          {policyType === 'privacy' && (
            <>
              <p className="font-semibold text-[#171717]">Last updated: 2026</p>
              <p>
                At <strong>WebPoint Development</strong>, we respect your privacy and are committed to protecting the information you share with us during the course of store development.
              </p>
              <h4 className="font-bold text-[#171717] pt-2">1. Information We Collect</h4>
              <p>
                We collect your business name, contact details (WhatsApp number and email address), and project preferences provided during onboarding solely to design, configure, and transfer your Shopify store.
              </p>
              <h4 className="font-bold text-[#171717] pt-2">2. Confidentiality & Shopify Credentials</h4>
              <p>
                Any access permissions granted to WebPoint Development to set up your Shopify account, domains, or third-party gateways are used exclusively for delivery purposes and revoked upon final handoff. We never share or sell your business data to third parties.
              </p>
              <h4 className="font-bold text-[#171717] pt-2">3. Security</h4>
              <p>
                We adhere to industry-standard protocols to ensure all communications and digital assets remain encrypted and secure throughout the 24-hour turnaround process.
              </p>
            </>
          )}

          {policyType === 'terms' && (
            <>
              <p className="font-semibold text-[#171717]">Last updated: 2026</p>
              <p>
                By requesting store development services from <strong>WebPoint Development</strong>, you agree to the following terms:
              </p>
              <h4 className="font-bold text-[#171717] pt-2">1. Scope of Deliverables</h4>
              <p>
                The ₹1,999 complete package includes the deliverables explicitly outlined on our website: storefront design, 40+ curated products, custom branding, domain assistance, and A–Z guidance.
              </p>
              <h4 className="font-bold text-[#171717] pt-2">2. 0% Advance & Payment Terms</h4>
              <p>
                We do not demand advance fees before beginning store creation. Payment is due upon completion and presentation of the live preview for your review and satisfaction.
              </p>
              <h4 className="font-bold text-[#171717] pt-2">3. Independent Merchant Ownership</h4>
              <p>
                Upon delivery, you hold 100% full ownership of your Shopify account, store contents, and business domain. WebPoint Development operates strictly as a professional design and setup service.
              </p>
            </>
          )}

          {policyType === 'refund' && (
            <>
              <p className="font-semibold text-[#171717]">Last updated: 2026</p>
              <h4 className="font-bold text-[#171717]">Our 0% Advance Risk-Free Policy</h4>
              <p>
                Because WebPoint Development operates on a strictly <strong>0% Advance Payment</strong> model, you take zero upfront financial risk. We build and configure your Shopify store first, give you live inspection access, and you only complete payment of ₹1,999 once satisfied with the design and catalog.
              </p>
              <h4 className="font-bold text-[#171717] pt-2">Post-Delivery Satisfaction</h4>
              <p>
                If any adjustments or refinements to branding, copy, or collections are requested during your review walkthrough, our team executes them promptly prior to final account transfer.
              </p>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#FAF8F2] border-t border-[#E8E2D8] text-right">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#171717] hover:bg-[#C8242B] text-[#FCF4E1] text-xs font-bold rounded-xl transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};

export default PolicyModal;
