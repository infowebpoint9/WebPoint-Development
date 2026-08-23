import { FAQItem, PortfolioProject, ServiceItem } from '../types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'store-design',
    number: '01',
    title: 'Professional Store Design',
    description: 'Custom Shopify storefront crafted with modern UI/UX principles, high-clarity typography, and conversion-optimized layout hierarchy.',
    features: [
      'Tailored color palette & visual system',
      'Hero banner and promotional architecture',
      'Intuitive collection & category structure',
      'High-converting product landing layout'
    ],
    icon: 'Layout'
  },
  {
    id: 'winning-products',
    number: '02',
    title: 'Winning Product Selection',
    description: '40+ carefully curated high-demand product opportunities handpicked for current market demand, appeal, and healthy margins.',
    features: [
      '40+ pre-vetted trending products',
      'High-margin pricing structure',
      'Reliable supplier mapping',
      'Categorized by clear niche collections'
    ],
    icon: 'TrendingUp'
  },
  {
    id: 'product-listing',
    number: '03',
    title: 'Complete Product Listing',
    description: 'Turnkey catalog setup including high-resolution imagery, structured bullet points, benefit-driven descriptions, and variant configs.',
    features: [
      'High-definition image galleries',
      'Formatted product specifications',
      'Benefit-focused selling copy',
      'SKU & inventory configuration'
    ],
    icon: 'ShoppingBag'
  },
  {
    id: 'custom-branding',
    number: '04',
    title: 'Custom Business Branding',
    description: 'Distinctive brand identity package including custom vector logo, favicons, typography pairing, and cohesive color guidelines.',
    features: [
      'Custom business logo creation',
      'Crisp browser favicon & webclip',
      'Brand style guide & color accents',
      'Consistent header & footer badges'
    ],
    icon: 'Sparkles'
  },
  {
    id: 'domain-setup',
    number: '05',
    title: 'Domain Setup',
    description: 'Complete assistance with custom domain connection, DNS record configuration, SSL security certificate, and clean URLs.',
    features: [
      'Custom domain DNS linking',
      'Free SSL padlock encryption',
      'Clean canonical URL structuring',
      'Custom brand email redirection guidance'
    ],
    icon: 'Globe'
  },
  {
    id: 'store-optimization',
    number: '06',
    title: 'Store Optimization',
    description: 'Strategic placement of trust badges, customer review layouts, sticky add-to-cart bars, and streamlined multi-step checkout flow.',
    features: [
      'Sticky quick-action checkout triggers',
      'Strategic social proof & trust badges',
      'Fast-loading asset optimization',
      'Cart drawer with free shipping meters'
    ],
    icon: 'Zap'
  },
  {
    id: 'mobile-responsive',
    number: '07',
    title: 'Mobile Responsive Design',
    description: 'Precision-tested layout designed for thumb-friendly mobile navigation where over 80% of dropshipping shoppers transact.',
    features: [
      'Touch-first navigation & sticky CTAs',
      'Responsive image srcset & typography',
      'Smooth swipeable product carousels',
      'Tested across iOS & Android devices'
    ],
    icon: 'Smartphone'
  },
  {
    id: 'az-guidance',
    number: '08',
    title: 'A–Z Guidance',
    description: 'Practical, human-led walk-through of your Shopify admin dashboard, order fulfillment steps, payment gateway setup, and app management.',
    features: [
      '1-on-1 walkthrough of admin controls',
      'Order fulfillment & shipping guide',
      'Payment gateway activation checklist',
      'Direct WhatsApp post-handover support'
    ],
    icon: 'Compass'
  }
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Share Your Requirements',
    description: 'Tell us about your target business, preferred niche, and brand vision through our simple onboarding form or WhatsApp.',
    time: 'Step 1 • 15 Mins',
    details: 'Choose your desired industry (Fashion, Electronics, Beauty, Home, Fitness, Gadgets) or let our team curate 40+ trending products suited for your market.'
  },
  {
    step: '02',
    title: 'We Build Your Store',
    description: 'Our senior development team designs and structures your custom storefront, configures products, and integrates branding.',
    time: 'Step 2 • 24 Hours',
    details: 'We build the full store structure, load all 40+ product listings with descriptions and media, connect payment gateways, and configure mobile layouts.'
  },
  {
    step: '03',
    title: 'Review & Finalize',
    description: 'You receive live preview access to inspect your completed store, test user flows, and request any fine-tuning adjustments.',
    time: 'Step 3 • Live Walkthrough',
    details: 'Review every page, test the mobile experience, examine product collections, and request any design or copy tweaks before final handoff.'
  },
  {
    step: '04',
    title: 'Your Store Goes Live',
    description: 'After your 100% approval, we transfer ownership. You pay only after completion with 0% upfront risk.',
    time: 'Step 4 • Ready to Sell',
    details: 'We provide clear A–Z guidance on launching your campaigns, managing orders, and operating your new Shopify business.'
  }
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'clyton-shop',
    name: 'Clyton.shop',
    category: 'Featured Store • Lifestyle & Tech',
    description: 'A flagship modern ecommerce storefront engineered with high-contrast typography, fast collection filtering, and streamlined single-click checkout.',
    designStyle: 'Minimalist High-End Ecommerce',
    colorPalette: ['#171717', '#C8242B', '#FCF4E1', '#E8E2D8'],
    heroImage: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
    metrics: ['40+ Curated Products', 'Sub-second Page Speed', '100% Responsive'],
    tags: ['Shopify Liquid', 'Custom Branding', 'Mobile First', 'Live Client Store'],
    isFeatured: true,
    demoUrl: 'https://clyton.shop',
    features: [
      'Comprehensive product collection catalog with 40+ SKUs',
      'Sticky add-to-cart & floating checkout trigger',
      'Trust guarantee seals and real-time shipping calculator',
      'Dynamic product variant selector with instant preview'
    ]
  },
  {
    id: 'atelier-noir',
    name: 'Atelier Noir',
    category: 'Fashion & Luxury Apparel',
    description: 'Editorial fashion storefront featuring large imagery, refined lookbooks, size guide drawers, and clean monochrome aesthetics with subtle brand red highlights.',
    designStyle: 'Luxury Editorial & High Fashion',
    colorPalette: ['#111111', '#FCF4E1', '#C8242B', '#E5E5E5'],
    heroImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80',
    metrics: ['Editorial Grid', 'Lookbook Integration', '40+ Apparel Items'],
    tags: ['Fashion', 'Apparel', 'Lookbook', 'Variant Swatches'],
    features: [
      'Color swatch selector with live model photo swap',
      'Interactive size recommendation modal',
      'Curated capsule collection layouts',
      'Instagram-style customer photo social grid'
    ]
  },
  {
    id: 'lumina-organics',
    name: 'Lumina Organics',
    category: 'Beauty & Skincare',
    description: 'Clean, radiant botanical skincare brand store with ingredient transparency modules, routine bundles, and glowing customer proof sections.',
    designStyle: 'Clean Botanical & Dermatologist Trust',
    colorPalette: ['#23201D', '#F4EDE2', '#C8242B', '#D2C5B4'],
    heroImage: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&q=80',
    metrics: ['Routine Builder', 'Ingredient Badges', '40+ Skincare SKUs'],
    tags: ['Beauty', 'Skincare', 'Clean Beauty', 'Cross-Sell Bundles'],
    features: [
      'Key ingredient breakdown accordion per product',
      'Frequently bought together bundle discount logic',
      'Before/After customer result gallery placeholders',
      'Usage timeline and application guide tabs'
    ]
  },
  {
    id: 'pulse-acoustics',
    name: 'Pulse Acoustics',
    category: 'Electronics & Audio',
    description: 'High-performance audio equipment storefront with dark mode accents, technical specification comparison tables, and 360-degree product presentation.',
    designStyle: 'Precision Tech & Hi-Fi Audio',
    colorPalette: ['#0F0F10', '#1C1C1E', '#C8242B', '#F3F3F3'],
    heroImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80',
    metrics: ['Tech Specs Matrix', '3D Audio Features', '40+ Audio Products'],
    tags: ['Electronics', 'Audio', 'Tech Specs', 'Dark UI'],
    features: [
      'Interactive feature comparison chart',
      'Noise-cancellation visual frequency graph',
      'Compatibility checker for devices',
      'Express warranty registration banner'
    ]
  },
  {
    id: 'nordhaus-living',
    name: 'NordHaus Living',
    category: 'Home & Lifestyle',
    description: 'Warm Scandinavian interior decor store with room-by-room navigation, material texture showcases, and tiered shipping tier bars.',
    designStyle: 'Warm Scandinavian Minimalist',
    colorPalette: ['#1C1B1A', '#FAF7F2', '#C8242B', '#E3DDD3'],
    heroImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80',
    metrics: ['Room Selector', 'Material Highlights', '40+ Home Items'],
    tags: ['Home Decor', 'Living', 'Minimalist', 'Room Showcase'],
    features: [
      'Shop by room (Living, Bedroom, Office, Dining)',
      'Dimensions and room scale visualization',
      'Care instructions and material certifications',
      'Threshold free shipping calculator'
    ]
  },
  {
    id: 'vigortech-fit',
    name: 'VigorTech Active',
    category: 'Fitness & Athletic Gear',
    description: 'Dynamic athletic apparel and training accessories store built with high-contrast action visuals, athlete gear guides, and quick-add drawer.',
    designStyle: 'High-Energy Performance & Modern Sports',
    colorPalette: ['#141414', '#FCF4E1', '#C8242B', '#E5E5E5'],
    heroImage: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80',
    metrics: ['Quick Add Drawer', 'Activity Filter', '40+ Gear SKUs'],
    tags: ['Fitness', 'Sportswear', 'High Conversion', 'Sticky CTA'],
    features: [
      'Workout type filtering (Strength, Cardio, Recovery, Yoga)',
      'Quick add-to-bag without leaving catalog page',
      'Fabric technology callouts (Moisture-wicking, 4-way stretch)',
      'Size & fit guarantee reassurance badges'
    ]
  }
];

export const WHY_CHOOSE_US_ITEMS = [
  {
    title: 'Professional First Impression',
    description: 'Shoppers decide whether to trust a store in 3 seconds. We build stores that feel like established, trustworthy retail brands rather than generic dropshipping sites.',
    icon: 'ShieldCheck'
  },
  {
    title: 'Complete Turnkey Store Setup',
    description: 'Get storefront design, 40+ pre-vetted winning products, custom branding, product descriptions, domain setup, and technical configuration in one unified package.',
    icon: 'PackageCheck'
  },
  {
    title: 'Transparent Flat Pricing',
    description: 'No confusing tier matrices, no unexpected upsells, and no hidden server or setup fees. You pay the exact advertised ₹1,999 flat rate.',
    icon: 'CreditCard'
  },
  {
    title: '24-Hour Fast Turnaround',
    description: 'Your complete store is targeted for completion and delivery within 24 hours of receiving your basic business preferences.',
    icon: 'Clock'
  },
  {
    title: 'Mobile-First Architecture',
    description: 'Every button, drawer, and product carousel is engineered specifically for smartphone screens where 85%+ of social ad traffic shops.',
    icon: 'Smartphone'
  },
  {
    title: 'Human Support & A–Z Guidance',
    description: 'Real developers guide you through your dashboard, order fulfillment, and domain connection instead of handing off an unexplained theme file.',
    icon: 'Headphones'
  }
];

export const TRUST_PILLARS = [
  {
    title: 'Clear Flat Pricing',
    description: 'Know exactly what is included before taking the first step. Flat ₹1,999 with all 10 core deliverables explicitly outlined.',
    badge: '100% Transparent'
  },
  {
    title: '0% Advance Payment',
    description: 'We do not ask for advance money before starting. You inspect the completed storefront first and only pay once satisfied.',
    badge: 'Zero Upfront Risk'
  },
  {
    title: 'Structured Transparent Process',
    description: 'Understand every stage of the 24-hour turnaround with direct WhatsApp communication and milestone visibility.',
    badge: '4-Step Journey'
  },
  {
    title: 'No Hidden Charges',
    description: 'Everything stated in our all-in-one package is delivered with no unexpected surprise bills or maintenance traps.',
    badge: 'Honest Delivery'
  }
];

export const BEFORE_AFTER_ITEMS = {
  before: [
    { title: 'Basic Cluttered Template', desc: 'Generic default theme with misaligned sections and inconsistent spacing.' },
    { title: 'Poor Visual Hierarchy', desc: 'Eye gets lost with wall of plain text and confusing product layouts.' },
    { title: 'Weak Product Presentation', desc: 'Low-res manufacturer images and messy copied bullet points.' },
    { title: 'Low Brand Trust', desc: 'Looks like an unverified pop-up store, causing customers to abandon cart.' },
    { title: 'Unclear Navigation Flow', desc: 'Hidden checkout buttons and confusing mobile navigation menus.' }
  ],
  after: [
    { title: 'Professional Custom Storefront', desc: 'Clean, intentional layout designed around your niche and brand personality.' },
    { title: 'Strong Visual Hierarchy', desc: 'Prominent headline, clear collection cards, and high-contrast call-to-actions.' },
    { title: '40+ Polished Product Listings', desc: 'High-definition galleries, benefit-driven copy, and structured specs.' },
    { title: 'Authentic Brand Identity', desc: 'Custom logo, cohesive brand palette, SSL security, and verified trust badges.' },
    { title: 'Streamlined Customer Journey', desc: 'Sticky add-to-cart, slide-out cart drawer, and frictionless checkout.' }
  ]
};

export const FAQ_DATA: FAQItem[] = [
  {
    id: 1,
    category: 'Pricing & Payment',
    question: 'What is included in the ₹1,999 package?',
    answer: 'The ₹1,999 complete package includes everything required to launch: professional storefront design, 40+ selected winning products, complete product listings with HD images and benefit-driven descriptions, custom business logo and branding, domain setup assistance, store conversion optimization, mobile responsive architecture, and A–Z guidance.'
  },
  {
    id: 2,
    category: 'Features & Design',
    question: 'How many products will be added to my store?',
    answer: 'We add 40+ carefully curated products in your chosen niche. Each product comes complete with high-resolution imagery, structured bullet points, clear specifications, and competitive pricing configured for healthy profit margins.'
  },
  {
    id: 3,
    category: 'Features & Design',
    question: 'Do you provide the domain?',
    answer: 'We guide and assist you with complete domain setup and DNS configuration. We connect your custom brand domain directly to your Shopify store, set up the SSL security padlock, and ensure all web addresses resolve cleanly.'
  },
  {
    id: 4,
    category: 'Features & Design',
    question: 'Will my store be mobile responsive?',
    answer: 'Yes, absolutely. Over 80% of modern ecommerce traffic comes from smartphones. Every page, collection grid, and checkout element is built mobile-first, ensuring smooth performance on iPhones, Android devices, tablets, and desktop browsers.'
  },
  {
    id: 5,
    category: 'Process & Delivery',
    question: 'How long does the setup take?',
    answer: 'Our standard turnkey store setup is targeted for completion within 24 hours after you share your business name and preferred niche requirements.'
  },
  {
    id: 6,
    category: 'Process & Delivery',
    question: 'Can I request design changes?',
    answer: 'Yes. Once we deliver the initial completed store, you receive a review walkthrough where you can request adjustments to colors, banner copy, logo refinements, or specific product placements.'
  },
  {
    id: 7,
    category: 'Features & Design',
    question: 'Do you provide product images and descriptions?',
    answer: 'Yes. All 40+ products are loaded with clear, high-resolution product images, clean feature bullet points, and consumer-focused descriptions written to highlight key benefits.'
  },
  {
    id: 8,
    category: 'Pricing & Payment',
    question: 'How does the 0% advance payment work?',
    answer: 'We believe in building genuine trust with entrepreneurs. We do not ask for upfront advance payments before starting work. We build and structure your store first, present the completed live preview for your inspection, and you only pay the ₹1,999 after you are satisfied.'
  },
  {
    id: 9,
    category: 'Support',
    question: 'Do you provide Shopify support after completion?',
    answer: 'Yes. We provide comprehensive A–Z post-handover guidance. We show you how to navigate your Shopify admin dashboard, process customer orders, manage product stock, and connect your payment gateways.'
  },
  {
    id: 10,
    category: 'Process & Delivery',
    question: 'How can I start my project?',
    answer: 'You can start immediately by clicking the "Build My Store" or "Start Your Project" buttons on this website, or by sending us a message directly on WhatsApp with your preferred business niche. Our team will acknowledge within minutes and begin your setup.'
  }
];

export const TESTIMONIAL_PLACEHOLDERS = [
  {
    id: 1,
    status: 'Verified Project Review Placeholder',
    category: 'Fashion & Apparel Store',
    quote: 'Client testimonial will be added here.',
    author: 'Verified Entrepreneur',
    role: 'Store Owner',
    turnaround: '24h Delivery'
  },
  {
    id: 2,
    status: 'Verified Project Review Placeholder',
    category: 'Electronics & Audio Store',
    quote: 'Client testimonial will be added here.',
    author: 'Verified Entrepreneur',
    role: 'Ecommerce Brand',
    turnaround: '24h Delivery'
  },
  {
    id: 3,
    status: 'Verified Project Review Placeholder',
    category: 'Beauty & Skincare Store',
    quote: 'Client testimonial will be added here.',
    author: 'Verified Entrepreneur',
    role: 'Digital Store Founder',
    turnaround: '24h Delivery'
  }
];
