import React, { useState, useEffect } from 'react';
import { MessageCircle, Phone, ArrowUp, PhoneCall } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface FloatingControlsProps {
  lang: Language;
  onOpenCallbackModal: () => void;
}

export const FloatingControls: React.FC<FloatingControlsProps> = ({ lang, onOpenCallbackModal }) => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const t = translations[lang];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappUrl = "https://wa.me/212648987275?text=" + encodeURIComponent(
    lang === 'ar'
      ? "السلام عليكم، أود الاستفسار عن التسجيل بمركز FEDA للتكوين ببرشيد."
      : "Bonjour FEDA Centre de Formation, je voudrais avoir plus d'informations sur vos cours."
  );

  return (
    <div className="fixed bottom-6 left-6 z-40 flex flex-col items-start gap-3 rtl:right-6 rtl:left-auto">
      
      {/* Floating WhatsApp Button with pulse animation */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="pulse-whatsapp flex items-center justify-center w-12 h-12 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-xl transition-transform hover:scale-110"
        title="WhatsApp Officiel (+212 648 98 72 75)"
        aria-label="Contact via WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
      </a>

      {/* Direct Phone Call Button */}
      <a
        href="tel:+212648987275"
        className="flex items-center justify-center w-11 h-11 rounded-full bg-[#D90429] hover:bg-[#b00320] text-white shadow-lg transition-transform hover:scale-110"
        title="Appeler directement (+212 648 98 72 75)"
        aria-label="Direct Phone Call"
      >
        <Phone className="w-5 h-5" />
      </a>

      {/* Floating Callback Request Pill */}
      <button
        onClick={onOpenCallbackModal}
        className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-full bg-slate-900/90 hover:bg-slate-900 text-white font-bold text-xs shadow-lg backdrop-blur-md transition-all border border-slate-700 hover:border-[#F4B400]"
      >
        <PhoneCall className="w-3.5 h-3.5 text-[#F4B400]" />
        <span>{t.callback_btn}</span>
      </button>

      {/* Back To Top */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-white shadow-md hover:bg-[#D90429] hover:text-white transition-all"
          title="Back to Top"
          aria-label="Scroll back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

    </div>
  );
};
