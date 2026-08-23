import React, { useState } from 'react';
import { FAQ_DATA } from '../data/agencyData';
import { ChevronDown, HelpCircle, Search, MessageSquare } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openIds, setOpenIds] = useState<number[]>([1, 8]); // Default open 1 and 8
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Pricing & Payment', 'Features & Design', 'Process & Delivery', 'Support'];

  const toggleAccordion = (id: number) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredFaqs = FAQ_DATA.filter((faq) => {
    const matchesCategory = activeCategory === 'All' || faq.category === activeCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="faq" className="py-20 md:py-32 bg-[#FAF8F2] relative border-t border-[#E8E2D8]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FCF4E1] border border-[#E8E2D8] text-[#C8242B] text-xs font-extrabold tracking-widest uppercase mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#171717] tracking-tight mb-4">
            Clear Answers. No Ambiguity.
          </h2>

          <p className="text-base text-[#242424]/80 font-normal">
            Everything you need to know about our ₹1,999 Shopify dropshipping store development package.
          </p>
        </div>

        {/* Search & Category Filter */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-[#242424]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search questions (e.g. advance payment, domain, delivery time)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white rounded-xl border border-[#E8E2D8] text-sm text-[#171717] focus:outline-none focus:border-[#C8242B] transition-colors"
            />
          </div>

          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#C8242B] text-[#FCF4E1]'
                    : 'bg-[#FCF4E1] text-[#242424] hover:bg-white border border-[#E8E2D8]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3.5">
          {filteredFaqs.map((faq) => {
            const isOpen = openIds.includes(faq.id);

            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen ? 'bg-white border-[#C8242B] shadow-xs' : 'bg-white border-[#E8E2D8] hover:border-[#C8242B]/40'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full px-6 py-4.5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-[#C8242B] bg-[#FCF4E1] px-2 py-0.5 rounded">
                      Q{faq.id < 10 ? `0${faq.id}` : faq.id}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-[#171717]">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#242424]/70 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#C8242B]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-[#242424]/85 leading-relaxed border-t border-[#E8E2D8]/50 animate-in fade-in duration-200">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still Have Questions Box */}
        <div className="mt-12 p-6 rounded-2xl bg-[#FCF4E1] border border-[#E8E2D8] text-center">
          <h4 className="text-sm font-bold text-[#171717] mb-1">Still have questions before starting?</h4>
          <p className="text-xs text-[#242424]/75 mb-4">
            Chat directly with our development team on WhatsApp for prompt, honest guidance.
          </p>
          <a
            href="https://wa.me/?text=Hi%20WebPoint%20Development%2C%20I%20have%20a%20question%20about%20your%20Shopify%20store%20service."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#C8242B] hover:bg-[#b01e24] text-[#FCF4E1] text-xs font-bold uppercase tracking-widest rounded-full transition-colors shadow-md"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Ask Us on WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};

export default FAQSection;
