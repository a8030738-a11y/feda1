/**
 * FEDA Centre de Formation - Berrechid
 * Official Web Application
 */

import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Language, Course, LeadRegistration, CallbackRequest } from './types';
import { initialCourses } from './data/courses';
import { initialTeachers, initialGallery, initialTestimonials, initialFAQs } from './data/mockData';

import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrustSection } from './components/TrustSection';
import { CourseCatalog } from './components/CourseCatalog';
import { TeachersSection } from './components/TeachersSection';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { FloatingControls } from './components/FloatingControls';
import { CookieBanner } from './components/CookieBanner';
import { Footer } from './components/Footer';
import { AdminDashboard } from './components/AdminDashboard';

// Lazy loaded non-critical interactive components & modals
const CallbackModal = lazy(() => import('./components/CallbackModal').then(m => ({ default: m.CallbackModal })));
const BrandIdentityModal = lazy(() => import('./components/BrandIdentityModal').then(m => ({ default: m.BrandIdentityModal })));
const AdminModal = lazy(() => import('./components/AdminModal').then(m => ({ default: m.AdminModal })));
const AiChatbot = lazy(() => import('./components/AiChatbot').then(m => ({ default: m.AiChatbot })));

export default function App() {
  // Check if current path is an admin route (/admin, /admin/login, /admin/dashboard)
  const currentPath = window.location.pathname.toLowerCase();
  const isAdminRoute = currentPath.startsWith('/admin');

  // Language State (French default)
  const [lang, setLang] = useState<Language>('fr');

  // Theme State (Light default with pure white #FFFFFF & #F8FAFC)
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('feda_theme');
    return saved === 'dark';
  });

  // Modals state
  const [isCallbackOpen, setIsCallbackOpen] = useState<boolean>(false);
  const [isBrandModalOpen, setIsBrandModalOpen] = useState<boolean>(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState<boolean>(false);
  const [preselectedCourse, setPreselectedCourse] = useState<Course | null>(null);

  // Dynamic Data States
  const [courses] = useState<Course[]>(initialCourses);
  const [teachers] = useState(initialTeachers);
  const [gallery] = useState(initialGallery);
  const [testimonials] = useState(initialTestimonials);
  const [faqs] = useState(initialFAQs);

  // Lead Registrations list
  const [registrations, setRegistrations] = useState<LeadRegistration[]>([
    {
      id: 'lead-101',
      fullName: 'Othmane Bennani',
      phone: '0648987275',
      email: 'othmane@gmail.com',
      courseTitle: 'Allemand Général & Communication (A1 - B2)',
      level: 'Débutant (A1)',
      preferredSchedule: 'Soir (18h30 - 21h)',
      preferredLanguage: 'FR',
      createdAt: '2026-08-04 14:30',
      status: 'new'
    }
  ]);

  // Callback requests list
  const [callbacks, setCallbacks] = useState<CallbackRequest[]>([
    {
      id: 'cb-201',
      fullName: 'Hamza Chraibi',
      phone: '0677889900',
      preferredLanguage: 'FR',
      preferredTime: 'Matin (09h00 - 12h00)',
      createdAt: '2026-08-04 11:00',
      status: 'pending'
    }
  ]);

  // Update HTML document attributes when language changes
  useEffect(() => {
    const rootEl = document.documentElement;
    if (lang === 'ar') {
      rootEl.setAttribute('dir', 'rtl');
      rootEl.setAttribute('lang', 'ar');
    } else {
      rootEl.setAttribute('dir', 'ltr');
      rootEl.setAttribute('lang', lang);
    }
  }, [lang]);

  // Update HTML class when dark mode changes
  useEffect(() => {
    const rootEl = document.documentElement;
    if (isDarkMode) {
      rootEl.classList.add('dark');
      localStorage.setItem('feda_theme', 'dark');
    } else {
      rootEl.classList.remove('dark');
      localStorage.setItem('feda_theme', 'light');
    }
  }, [isDarkMode]);

  const handleToggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  const handleOpenRegisterForCourse = (course: Course) => {
    setPreselectedCourse(course);
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddRegistration = (lead: Omit<LeadRegistration, 'id' | 'createdAt' | 'status'>) => {
    const newReg: LeadRegistration = {
      ...lead,
      id: 'lead-' + Date.now(),
      createdAt: new Date().toLocaleString(),
      status: 'new'
    };
    setRegistrations((prev) => [newReg, ...prev]);
  };

  const handleAddCallback = (cb: Omit<CallbackRequest, 'id' | 'createdAt' | 'status'>) => {
    const newCb: CallbackRequest = {
      ...cb,
      id: 'cb-' + Date.now(),
      createdAt: new Date().toLocaleString(),
      status: 'pending'
    };
    setCallbacks((prev) => [newCb, ...prev]);
  };

  const handleDeleteRegistration = (id: string) => {
    setRegistrations((prev) => prev.filter((r) => r.id !== id));
  };

  const handleDeleteCallback = (id: string) => {
    setCallbacks((prev) => prev.filter((c) => c.id !== id));
  };

  // If user navigated directly to /admin, /admin/login or /admin/dashboard
  if (isAdminRoute) {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-100 font-sans p-4 md:p-8 flex flex-col justify-center items-center">
        <div className="w-full max-w-6xl">
          <AdminDashboard
            lang={lang}
            isStandaloneRoute={true}
            courses={courses}
          />
        </div>
      </div>
    );
  }

  return (

    <div className="min-h-screen flex flex-col bg-white dark:bg-[#020617] text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">
      
      {/* Navbar */}
      <Navbar
        lang={lang}
        onLanguageChange={setLang}
        isDarkMode={isDarkMode}
        onToggleTheme={handleToggleTheme}
        onOpenRegisterModal={() => {
          const contactSection = document.querySelector('#contact');
          contactSection?.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenAdminModal={() => setIsAdminModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection
          lang={lang}
          onOpenRegisterModal={() => {
            const contactSection = document.querySelector('#contact');
            contactSection?.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenCallbackModal={() => setIsCallbackOpen(true)}
        />

        {/* Trust & Value Pillars */}
        <TrustSection lang={lang} />

        {/* Course Catalog */}
        <CourseCatalog
          courses={courses}
          lang={lang}
          onSelectCourseForRegistration={handleOpenRegisterForCourse}
        />

        {/* Teachers */}
        <TeachersSection teachers={teachers} lang={lang} />

        {/* Photo Gallery */}
        <GallerySection gallery={gallery} lang={lang} />

        {/* Testimonials */}
        <TestimonialsSection testimonials={testimonials} lang={lang} />

        {/* FAQ */}
        <FAQSection faqs={faqs} lang={lang} />

        {/* Contact & Registration Form */}
        <ContactSection
          lang={lang}
          courses={courses}
          preselectedCourse={preselectedCourse}
          onSubmitRegistration={handleAddRegistration}
        />
      </main>

      {/* Footer */}
      <Footer
        lang={lang}
        onOpenAdminModal={() => setIsAdminModalOpen(true)}
      />

      {/* Floating Action Controls */}
      <FloatingControls
        lang={lang}
        onOpenCallbackModal={() => setIsCallbackOpen(true)}
      />

      {/* Lazy Loaded Modals & Assistant */}
      <Suspense fallback={null}>
        {/* AI Chatbot Assistant */}
        <AiChatbot
          lang={lang}
          onOpenRegisterModal={() => {
            const contactSection = document.querySelector('#contact');
            contactSection?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Callback Request Modal */}
        {isCallbackOpen && (
          <CallbackModal
            isOpen={isCallbackOpen}
            onClose={() => setIsCallbackOpen(false)}
            lang={lang}
            onSubmitCallback={handleAddCallback}
          />
        )}

        {/* Brand Identity Showcase Modal */}
        {isBrandModalOpen && (
          <BrandIdentityModal
            isOpen={isBrandModalOpen}
            onClose={() => setIsBrandModalOpen(false)}
            lang={lang}
          />
        )}

        {/* Private Admin Dashboard Modal */}
        {isAdminModalOpen && (
          <AdminModal
            isOpen={isAdminModalOpen}
            onClose={() => setIsAdminModalOpen(false)}
            lang={lang}
            registrations={registrations}
            callbacks={callbacks}
            courses={courses}
            onDeleteRegistration={handleDeleteRegistration}
            onDeleteCallback={handleDeleteCallback}
            onOpenBrandModal={() => setIsBrandModalOpen(true)}
          />
        )}
      </Suspense>

      {/* Cookie Consent Banner */}
      <CookieBanner lang={lang} />

    </div>
  );
}
