import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  ShoppingBag, 
  CheckCircle2, 
  TrendingUp, 
  ShieldCheck, 
  Star, 
  Eye, 
  Flame, 
  Layers, 
  Check, 
  Smartphone,
  ExternalLink
} from 'lucide-react';
import { WebPointLogoIcon } from './Logo';

interface HeroProps {
  onOpenProjectModal: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenProjectModal, onScrollToSection }) => {
  const [activeVariant, setActiveVariant] = useState<'slate' | 'crimson' | 'bone'>('crimson');
  const [simulatedOrders, setSimulatedOrders] = useState<{ name: string; city: string; item: string; time: string }[]>([
    { name: 'Rohan M.', city: 'Bengaluru', item: 'Acoustic Headphone Pro', time: 'Just now' },
    { name: 'Pooja S.', city: 'Mumbai', item: 'Ceramic Aroma Diffuser', time: '2m ago' },
    { name: 'Vikram T.', city: 'Delhi NCR', item: 'Titanium Smart Ring', time: '4m ago' },
  ]);
  const [currentOrderIndex, setCurrentOrderIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentOrderIndex((prev) => (prev + 1) % simulatedOrders.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [simulatedOrders.length]);

  const currentOrder = simulatedOrders[currentOrderIndex];

  return (
    <section id="home" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-[#FAF8F2]">
      {/* Subtle geometric background grid pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#E8E2D8_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />
      
      {/* Abstract subtle accent glow */}
      <div className="absolute top-1/4 right-5 w-96 h-96 rounded-full bg-[#FCF4E1] blur-3xl -z-10 pointer-events-none opacity-80" />
      <div className="absolute -bottom-10 left-10 w-80 h-80 rounded-full bg-[#C8242B]/5 blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Small Trust Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FCF4E1] border border-[#E8E2D8] text-[#C8242B] text-xs font-bold tracking-wider uppercase mb-6 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#C8242B] animate-pulse" />
              <span>TRUSTED SHOPIFY STORE DEVELOPMENT</span>
            </div>

            {/* Main Headline with Editorial Serif Emphasis */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-extrabold text-[#171717] tracking-tight leading-[1.1] mb-6">
              We Build Shopify Stores That Look{' '}
              <span className="text-[#C8242B] italic font-editorial font-normal">
                Trustworthy
              </span>{' '}
              — And Ready to Sell.
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-[#242424]/85 leading-relaxed max-w-2xl mb-8 font-normal">
              Premium Shopify dropshipping store development for entrepreneurs who want a professional brand presence without spending thousands on development.
            </p>

            {/* Primary & Secondary CTAs with Editorial Pill Geometry */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10">
              <button
                id="hero-primary-cta"
                onClick={onOpenProjectModal}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#C8242B] hover:bg-[#b01e24] text-[#FCF4E1] font-bold text-xs sm:text-sm uppercase tracking-widest rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 group cursor-pointer"
              >
                <span>Build My Store</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                id="hero-secondary-cta"
                onClick={() => onScrollToSection('pricing')}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#FCF4E1] hover:bg-white text-[#171717] hover:text-[#C8242B] font-bold text-xs sm:text-sm uppercase tracking-widest rounded-full border border-[#E8E2D8] hover:border-[#C8242B]/40 transition-all duration-200 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#C8242B]" />
                <span>View Package Details</span>
              </button>
            </div>

            {/* 4 Supporting Trust Indicators */}
            <div className="pt-6 border-t border-[#E8E2D8] w-full grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#FCF4E1] border border-[#E8E2D8] flex items-center justify-center shrink-0">
                  <ShoppingBag className="w-4 h-4 text-[#C8242B]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#171717]">40+ Products</p>
                  <p className="text-[11px] text-[#242424]/70">Pre-vetted Winners</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#FCF4E1] border border-[#E8E2D8] flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-[#C8242B]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#171717]">Pro Design</p>
                  <p className="text-[11px] text-[#242424]/70">Custom Brand UI</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#FCF4E1] border border-[#E8E2D8] flex items-center justify-center shrink-0">
                  <Flame className="w-4 h-4 text-[#C8242B]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#171717]">Fast Delivery</p>
                  <p className="text-[11px] text-[#242424]/70">24-Hour Target</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#FCF4E1] border border-[#E8E2D8] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4 text-[#C8242B]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#171717]">No Hidden Fees</p>
                  <p className="text-[11px] text-[#242424]/70">0% Advance Pay</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Premium Interactive Mockup */}
          <div className="lg:col-span-5 relative">
            
            {/* Main Browser Mockup Container */}
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-2xl bg-[#171717] p-3 sm:p-4 shadow-xl border border-[#242424]">
              
              {/* Browser Header Bar */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#242424] text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                  <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                  <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
                </div>

                <div className="px-3 py-1 rounded-full bg-[#242424] text-[#FCF4E1]/90 text-[11px] font-mono flex items-center gap-2 border border-[#333333]">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>clyton.shop</span>
                </div>

                <div className="flex items-center gap-1.5 text-[#FCF4E1]/60 text-[11px] font-mono">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="hidden sm:inline">256-BIT SSL</span>
                </div>
              </div>

              {/* Fictional Shopify Storefront Preview */}
              <div className="bg-[#FAF8F2] rounded-xl overflow-hidden text-[#171717] border border-[#E8E2D8]">
                
                {/* Store Top Announcement */}
                <div className="bg-[#171717] text-[#FCF4E1] py-1.5 px-3 text-[10px] font-medium tracking-wide flex justify-between items-center">
                  <span>⚡ FLASH SALE: USE CODE <strong className="text-[#C8242B]">LAUNCH50</strong></span>
                  <span className="text-[10px] opacity-75">FREE SHIPPING OVER ₹999</span>
                </div>

                {/* Store Navigation Bar */}
                <div className="px-4 py-2.5 bg-white border-b border-[#E8E2D8] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-sm tracking-tight text-[#171717]">
                      CLYTON<span className="text-[#C8242B]">.</span>
                    </span>
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#FCF4E1] text-[#C8242B] font-bold">PRO STORE</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-[#242424]">
                    <span className="font-medium hover:text-[#C8242B] cursor-pointer">Catalog</span>
                    <span className="font-medium hover:text-[#C8242B] cursor-pointer">Best Sellers</span>
                    <div className="relative p-1 bg-[#FAF8F2] rounded-full border border-[#E8E2D8]">
                      <ShoppingBag className="w-3.5 h-3.5 text-[#171717]" />
                      <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#C8242B] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                        2
                      </span>
                    </div>
                  </div>
                </div>

                {/* Hero Product Spotlight Card */}
                <div className="p-4 bg-white">
                  <div className="relative rounded-lg overflow-hidden bg-[#FAF8F2] border border-[#E8E2D8] mb-3 group">
                    <img 
                      src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80" 
                      alt="Featured Shopify Product" 
                      className="w-full h-44 object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2 left-2 px-2 py-0.5 bg-[#C8242B] text-[#FCF4E1] text-[10px] font-bold rounded uppercase">
                      Winning Product #01
                    </div>
                    <div className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/70 backdrop-blur-xs text-white text-[10px] rounded flex items-center gap-1">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span>4.9 (1,240+)</span>
                    </div>
                  </div>

                  {/* Product Title & Pricing */}
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-bold text-xs sm:text-sm text-[#171717]">Pulse ANC Over-Ear Headphones</h4>
                      <p className="text-[11px] text-[#242424]/60">Active Noise Cancellation • 40h Battery</p>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-extrabold text-[#C8242B]">₹2,499</span>
                      <span className="block text-[10px] text-[#242424]/40 line-through">₹4,999</span>
                    </div>
                  </div>

                  {/* Variant Selection Chips */}
                  <div className="flex items-center justify-between mb-3 text-[11px]">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[#242424]/70">Color:</span>
                      <button 
                        onClick={() => setActiveVariant('crimson')}
                        className={`w-4 h-4 rounded-full bg-[#C8242B] border ${activeVariant === 'crimson' ? 'ring-2 ring-[#171717]' : ''}`}
                        title="Matte Crimson"
                      />
                      <button 
                        onClick={() => setActiveVariant('slate')}
                        className={`w-4 h-4 rounded-full bg-[#242424] border ${activeVariant === 'slate' ? 'ring-2 ring-[#C8242B]' : ''}`}
                        title="Obsidian Black"
                      />
                      <button 
                        onClick={() => setActiveVariant('bone')}
                        className={`w-4 h-4 rounded-full bg-[#E8E2D8] border ${activeVariant === 'bone' ? 'ring-2 ring-[#C8242B]' : ''}`}
                        title="Ivory Frost"
                      />
                    </div>
                    <span className="text-emerald-700 font-semibold text-[10px] flex items-center gap-1">
                      <Check className="w-3 h-3" /> In Stock (Ready to Dispatch)
                    </span>
                  </div>

                  {/* High-Converting Add to Bag Button */}
                  <div className="flex gap-2">
                    <button 
                      onClick={onOpenProjectModal}
                      className="flex-1 py-2 bg-[#C8242B] hover:bg-[#b01e24] text-[#FCF4E1] font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Instant Add to Cart</span>
                    </button>
                    <button 
                      onClick={onOpenProjectModal}
                      className="px-3 py-2 bg-[#171717] hover:bg-black text-[#FCF4E1] font-bold text-xs rounded-lg transition-colors cursor-pointer"
                    >
                      Buy Now
                    </button>
                  </div>
                </div>

                {/* 3 Value Pillars in Store Mockup */}
                <div className="px-4 py-2.5 bg-[#FAF8F2] border-t border-[#E8E2D8] grid grid-cols-3 gap-2 text-center text-[9px] text-[#242424]/80">
                  <div className="flex items-center justify-center gap-1 font-medium">
                    <CheckCircle2 className="w-3 h-3 text-[#C8242B]" /> 7-Day Returns
                  </div>
                  <div className="flex items-center justify-center gap-1 font-medium">
                    <ShieldCheck className="w-3 h-3 text-[#C8242B]" /> Verified Checkout
                  </div>
                  <div className="flex items-center justify-center gap-1 font-medium">
                    <Flame className="w-3 h-3 text-[#C8242B]" /> 24h Dispatch
                  </div>
                </div>

              </div>

            </div>

            {/* Floating Live Notification 1: Simulated Order Popup */}
            <div className="absolute -bottom-6 -left-4 sm:-left-8 bg-white border border-[#E8E2D8] rounded-xl p-3 shadow-lg max-w-[240px] z-20 transition-all duration-300 animate-in fade-in slide-in-from-bottom-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#FCF4E1] border border-[#E8E2D8] flex items-center justify-center shrink-0">
                  <ShoppingBag className="w-4 h-4 text-[#C8242B]" />
                </div>
                <div className="overflow-hidden">
                  <p className="text-[11px] font-bold text-[#171717] truncate">
                    {currentOrder.name} ({currentOrder.city})
                  </p>
                  <p className="text-[10px] text-[#242424]/70 truncate">
                    Purchased {currentOrder.item}
                  </p>
                  <span className="text-[9px] text-[#C8242B] font-semibold">
                    {currentOrder.time}
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Live Notification 2: Conversion Rate Indicator */}
            <div className="absolute -top-5 -right-3 sm:-right-6 bg-[#171717] text-[#FCF4E1] border border-[#242424] rounded-xl px-3.5 py-2 shadow-lg z-20 flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-[#C8242B] flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-[#FCF4E1]" />
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="text-xs font-bold">3.8% Avg. CVR</span>
                  <span className="text-[9px] text-emerald-400 font-bold">+180% vs template</span>
                </div>
                <p className="text-[10px] text-[#FCF4E1]/70">Conversion Architecture</p>
              </div>
            </div>

            {/* Floating Live Badge 3: Store Live Status */}
            <div className="hidden sm:flex absolute top-1/2 -right-6 bg-white/95 backdrop-blur-xs border border-[#E8E2D8] rounded-lg px-2.5 py-1.5 shadow-md items-center gap-1.5 z-20">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-[10px] font-bold text-[#171717]">Shopify Online</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
