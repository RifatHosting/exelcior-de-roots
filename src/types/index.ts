// Service Types
export interface Service {
  id: string;
  title: string;
  priceRange: string;
  description: string;
  features: string[];
  icon: string;
}

// Portfolio Types
export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  imageUrl: string;
  link?: string;
  category: string;
}

// Testimonial Types
export interface Testimonial {
  id: string;
  name: string;
  role?: string;
  content: string;
  rating: number;
  avatar?: string;
}

// FAQ Types
export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

// Order Types
export interface Order {
  id: string;
  serviceId: string;
  serviceName: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  message: string;
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  createdAt: string;
  updatedAt?: string;
}

// Chat Types
export interface ChatMessage {
  id: string;
  orderId: string;
  sender: 'admin' | 'customer';
  message: string;
  timestamp: string;
  read: boolean;
}

// Settings Types
export interface SiteSettings {
  siteName: string;
  logo: string;
  favicon: string;
  email: string;
  phone: string;
  address?: string;
  socialLinks: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
    github?: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string;
  };
}

// Admin User
export interface AdminUser {
  id: string;
  username: string;
  email: string;
  password: string; // hashed
  createdAt: string;
}

// Navigation Item
export interface NavItem {
  label: string;
  href: string;
  icon?: string;
}

// Process Step
export interface ProcessStep {
  id: string;
  number: number;
  title: string;
  description: string;
  icon: string;
}

// Pricing Plan
export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  description: string;
  popular?: boolean;
  features: string[];
}
