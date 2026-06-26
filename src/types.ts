export type PortfolioCategory = 'all' | 'natural' | 'fresh' | 'softglam' | 'korean';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'all'>;
  imageUrl: string;
  description: string;
  tag: string;
}

export interface ServicePackage {
  id: string;
  name: string;
  price: string; // Formatting as string to include "Ribuan/K" or exact price format (e.g., "Rp 350.000")
  originalPrice?: string;
  badge?: string;
  duration: string;
  facilities: string[];
  isPopular?: boolean;
  colorTheme: 'pink' | 'lavender' | 'peach';
}

export interface Testimonial {
  id: string;
  name: string;
  avatarUrl: string;
  campus: string;
  text: string;
  rating: number;
  date: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconName: 'brush' | 'sparkles' | 'clock' | 'smile' | 'award';
  color: 'pink' | 'lavender' | 'peach' | 'cream';
}
