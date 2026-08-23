export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  features: string[];
  icon: string;
}

export interface PortfolioProject {
  id: string;
  name: string;
  category: string;
  description: string;
  designStyle: string;
  colorPalette: string[];
  heroImage: string;
  metrics: string[];
  tags: string[];
  isFeatured?: boolean;
  demoUrl?: string;
  features: string[];
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category?: 'Pricing & Payment' | 'Process & Delivery' | 'Features & Design' | 'Support';
}

export interface ProjectFormData {
  fullName: string;
  whatsappNumber: string;
  emailAddress: string;
  businessName: string;
  niche: string;
  preferredPackage: string;
  message: string;
  domainRequired: boolean;
  readyToStart: string;
}
