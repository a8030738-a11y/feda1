import React, { useState } from 'react';
import { CallbackRequest, Language } from '../types';
import { translations } from '../data/translations';
import { PhoneCall, X, CheckCircle2, Clock, Globe } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface CallbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  onSubmitCallback: (callback: Omit<CallbackRequest, 'id' | 'createdAt' | 'status'>) => void;
}

export const CallbackModal: React.FC<CallbackModalProps> = ({
  isOpen,
  onClose,
  lang,
  onSubmitCallback
}) => {
  const t = translations[lang];

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredTime, setPreferredTime] = useState(t.callback_time_morning);
  const [preferredLanguage, setPreferredLanguage] = useState(lang.toUpperCase());
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone) return;

    try {
      await supabase.from('leads').insert([
        {
          full_name: fullName,
          phone: phone,
          course: 'Demande de Rappel / طلب اتصال',
          schedule: preferredTime,
          message: `Langue préférée: ${preferredLanguage}`,
          status: 'pending'
        }
      ]);
    } catch (err) {
      console.error('Supabase callback error:', err);
    }

    onSubmitCallback({
      fullName,
      phone,
      preferredTime,
      preferredLanguage
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-md bg-white dark:bg-[#0F172A] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 transition-colors">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Close"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="flex items-center gap-3 mb-2 text-[#D90429]">
          <PhoneCall className="w-6 h-6 animate-bounce" />
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
            {t.callback_modal_title}
          </h3>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-400 mb-6">
          {t.callback_modal_subtitle}
        </p>

        {submitted ? (
          <div className="p-6 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-2">
            <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400 mx-auto" />
            <h4 className="font-bold text-sm text-emerald-900 dark:text-emerald-200">
              Rappel enregistré !
            </h4>
            <p className="text-xs text-emerald-700 dark:text-emerald-400">
              Notre conseiller vous rappellera selon votre créneau choisi.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="cb_fullName" className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                {t.form_fullname} *
              </label>
              <input
                id="cb_fullName"
                type="text"
                required
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Ex: Yassine El Amrani"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-[#D90429] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="cb_phone" className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                {t.form_phone} *
              </label>
              <input
                id="cb_phone"
                type="tel"
                required
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="06 XX XX XX XX"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-[#D90429] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="cb_preferredTime" className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#F4B400]" />
                {t.callback_time}
              </label>
              <select
                id="cb_preferredTime"
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-[#D90429] focus:outline-none"
              >
                <option value={t.callback_time_morning}>{t.callback_time_morning}</option>
                <option value={t.callback_time_afternoon}>{t.callback_time_afternoon}</option>
                <option value={t.callback_time_evening}>{t.callback_time_evening}</option>
              </select>
            </div>

            <div>
              <label htmlFor="cb_preferredLanguage" className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1 flex items-center gap-1">
                <Globe className="w-3.5 h-3.5 text-[#FF6B00]" />
                {t.form_lang_pref}
              </label>
              <select
                id="cb_preferredLanguage"
                value={preferredLanguage}
                onChange={(e) => setPreferredLanguage(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-[#D90429] focus:outline-none"
              >
                <option value="FR">Français</option>
                <option value="AR">العربية</option>
                <option value="EN">English</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#D90429] hover:bg-[#b00320] text-white font-extrabold text-sm shadow-md transition-all mt-2"
            >
              {t.callback_submit}
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
