// Type definitions for Vimal Digital Marketing Website

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'Digital Marketing' | 'Website Development' | 'Branding';
  features: string[];
  starting_price?: string;
}

export interface Industry {
  id: string;
  name: string;
  description: string;
  icon: string;
  image: string;
  services_offered: string[];
}

export interface PortfolioProject {
  id: string;
  slug: string;
  client_name: string;
  title: string;
  industry: string;
  description: string;
  banner_image: string;
  services_used: string[];
  duration: string;
  technology: string[];
  results: { metric: string; value: string }[];
  before_image?: string;
  after_image?: string;
  gallery: string[];
  created_at?: string;
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  client_name: string;
  industry: string;
  client_background: string;
  challenge: string;
  research: string;
  strategy: string;
  execution: string;
  seo_work: string;
  paid_ads: string;
  social_strategy: string;
  analytics: string;
  results: string[];
  client_review: { name: string; role: string; review: string; image?: string };
  cover_image: string;
  created_at?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  role: string;
  image: string;
  rating: number;
  review: string;
  success_story: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  suitable_for: string;
  features: { name: string; included: boolean }[];
  highlighted?: boolean;
  cta_label: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  cover_image: string;
  author_name: string;
  author_image?: string;
  reading_time: number;
  tags: string[];
  created_at: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  socials?: { linkedin?: string; twitter?: string; instagram?: string };
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface ContactSubmission {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service?: string;
  budget?: string;
  message: string;
}

export interface NewsletterSubscriber {
  email: string;
  name?: string;
}
