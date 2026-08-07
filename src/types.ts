export type Language = 'fr' | 'ar' | 'en';

export type CourseCategory = 'all' | 'languages' | 'professional' | 'kids';

export interface Course {
  id: string;
  title: Record<Language, string>;
  category: 'languages' | 'professional' | 'kids';
  subcategory?: string;
  level: Record<Language, string>;
  duration: Record<Language, string>;
  schedule: Record<Language, string>;
  image: string;
  shortDescription: Record<Language, string>;
  fullDescription: Record<Language, string>;
  objectives: Record<Language, string[]>;
  modules: Record<Language, string[]>;
  certificateType: Record<Language, string>;
  popular?: boolean;
  featured?: boolean;
  price?: Record<Language, string>;
}

export interface Teacher {
  id: string;
  name: string;
  role: Record<Language, string>;
  bio: Record<Language, string>;
  experienceYears: number;
  specialization: Record<Language, string>;
  languagesSpoken: string[];
  avatar: string;
}

export interface GalleryItem {
  id: string;
  title: Record<Language, string>;
  category: 'classrooms' | 'students' | 'workshops' | 'certificates' | 'events';
  image: string;
  date?: string;
}

export interface Testimonial {
  id: string;
  studentName: string;
  course: Record<Language, string>;
  rating: number;
  comment: Record<Language, string>;
  avatar: string;
  date: string;
  verified?: boolean;
}

export interface FAQItem {
  id: string;
  question: Record<Language, string>;
  answer: Record<Language, string>;
  category: 'registration' | 'courses' | 'certificates' | 'schedule' | 'general';
}

export interface LeadRegistration {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  courseTitle: string;
  level: string;
  preferredSchedule: string;
  preferredLanguage: string;
  message?: string;
  createdAt: string;
  status: 'new' | 'contacted' | 'registered' | 'archived';
}

export interface CallbackRequest {
  id: string;
  fullName: string;
  phone: string;
  preferredLanguage: string;
  preferredTime: string;
  message?: string;
  createdAt: string;
  status: 'pending' | 'completed';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  suggestions?: string[];
}
