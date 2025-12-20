import { LucideIcon } from "lucide-react";

export interface ServiceAddOn {
  title: string;
  description?: string;
  price?: string;
}

export interface ServiceData {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  whoIsThisFor: string;
  benefits?: string[];
  features: string[]; // What's included
  excludedFeatures?: string[]; // What's not included
  idealFor: string[]; // Bullet points for property types/situations
  schedulingDetails?: string;
  addOns?: ServiceAddOn[];
  specificFaqs?: FaqItem[];
  icon: LucideIcon;
  imageSeed: number;
  priceStart: string;
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  text: string;
  rating: number;
  date: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SuburbRegion {
  name: string;
  suburbs: string[];
}

export interface Booking {
  id: string;
  customerName: string;
  mobile: string;
  email: string;
  suburb: string;
  serviceType: string;
  bedrooms: string;
  bathrooms: string;
  date: string;
  time: string;
  notes: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
}