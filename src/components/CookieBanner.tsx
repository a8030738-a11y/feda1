import React, { useState, useEffect } from 'react';
import { Cookie, X, Check } from 'lucide-react';
import { Language } from '../types';

interface CookieBannerProps {
  lang: Language;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({ lang }) => {
  const [accepted, setAccepted] = useState(true);

  useEffect(() => {
    const isAccepted = localStorage.getItem('feda_cookie_accepted');
    if (!isAccepted) {
      setAccepted(false);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('feda_cookie_accepted', 'true');
    setAccepted(true);
  };

  if (accepted) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-8 md:max-w-md z-40 p-4 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 shadow-2xl flex items-center gap-3">
      <Cookie className="w-8 h-8 text-[#F4B400] shrink-0" />
      <div className="flex-1 text-xs text-slate-600 dark:text-slate-300">
        Nous utilisons des cookies pour optimiser votre expérience de navigation et la sécurité du site FEDA.
      </div>
      <button
        onClick={handleAccept}
        className="px-3 py-2 rounded-xl bg-[#D90429] hover:bg-[#b00320] text-white text-xs font-bold transition-all shrink-0 flex items-center gap-1"
      >
        <Check className="w-3.5 h-3.5" />
        <span>Accepter</span>
      </button>
    </div>
  );
};
