import React, { useState, useEffect } from 'react';
import { Course, Language, LeadRegistration } from '../types';
import { translations } from '../data/translations';
import { MapPin, Phone, MessageCircle, Clock, Copy, Check, ExternalLink, Send, CheckCircle2, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface ContactSectionProps {
  lang: Language;
  courses: Course[];
  preselectedCourse?: Course | null;
  onSubmitRegistration: (lead: Omit<LeadRegistration, 'id' | 'createdAt' | 'status'>) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  lang,
  courses,
  preselectedCourse,
  onSubmitRegistration
}) => {
  const t = translations[lang];

  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [courseTitle, setCourseTitle] = useState(preselectedCourse ? preselectedCourse.title[lang] : '');
  const [level, setLevel] = useState('Débutant / المبتدئين');
  const [preferredSchedule, setPreferredSchedule] = useState('Soir (18h30 - 21h)');
  const [preferredLanguage, setPreferredLanguage] = useState(lang.toUpperCase());
  const [message, setMessage] = useState('');
  const [privacyAgreed, setPrivacyAgreed] = useState(true);

  useEffect(() => {
    if (preselectedCourse) {
      setCourseTitle(preselectedCourse.title[lang]);
    }
  }, [preselectedCourse, lang]);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText("3ème Étage, Appartement N°11, Résidence Haj Ahmed, Angle Rue Yacoub El Mansour, Boulevard Mohamed V, Berrechid 26100, Morocco");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone || isSubmitting) return;

    setIsSubmitting(true);

    try {
      const { data, error } = await supabase
        .from('leads')
        .insert([
          {
            full_name: fullName,
            phone: phone,
            email: email || '',
            course: courseTitle || 'General Inquiry',
            level: level || '',
            schedule: preferredSchedule || '',
            message: message || '',
            status: 'pending'
          }
        ]);

      if (error) throw error;

      // Also notify parent component state if needed
      onSubmitRegistration({
        fullName,
        phone,
        email,
        courseTitle: courseTitle || 'General Inquiry',
        level,
        preferredSchedule,
        preferredLanguage,
        message
      });

      setFormSubmitted(true);
      setFullName('');
      setPhone('');
      setEmail('');
      setMessage('');

      setTimeout(() => {
        setFormSubmitted(false);
      }, 6000);
    } catch (error: any) {
      console.error('Supabase Error:', error?.message || error);
      alert('حدث خطأ أثناء الإرسال: ' + (error?.message || 'يرجى التحقق من الاتصال بالإنترنت'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const googleMapsUrl = "https://www.google.com/maps/search/?api=1&query=7C88%2BG8+Berrechid";

  return (
    <section id="contact" className="py-16 md:py-24 bg-[#F8FAFC] dark:bg-[#0F172A] transition-colors border-t border-slate-200/80 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-black uppercase tracking-widest text-[#D90429] flex items-center justify-center gap-1.5">
            <MapPin className="w-4 h-4" /> Localisation & Inscription Directe
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            {t.contact_title}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            {t.contact_subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Official Business Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-[#020617] border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
              
              {/* Address */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#D90429]/10 text-[#D90429] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white mb-1">
                    {t.contact_address_label}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {t.contact_address_value}
                  </p>
                  <span className="inline-block mt-1 text-[11px] font-mono text-[#F4B400] font-bold">
                    {t.contact_plus_code}
                  </span>
                </div>
              </div>

              {/* Phone Direct */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#F4B400]/10 text-[#F4B400] flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white mb-1">
                    {t.contact_phone_label}
                  </h3>
                  <a
                    href="tel:+212648987275"
                    className="text-sm font-bold text-[#D90429] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D90429] rounded"
                  >
                    +212 648 98 72 75
                  </a>
                </div>
              </div>

              {/* WhatsApp Direct */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white mb-1">
                    {t.contact_whatsapp_label}
                  </h3>
                  <a
                    href="https://wa.me/212648987275"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded"
                  >
                    <span>+212 648 98 72 75</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Business Hours */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#FF6B00]/10 text-[#FF6B00] flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white mb-1">
                    {t.contact_hours_label}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-semibold">
                    {t.contact_hours_value}
                  </p>
                </div>
              </div>

              {/* Action Buttons for Map & Address */}
              <div className="pt-2 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D90429] transition-colors flex items-center gap-1.5"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? t.contact_copied : t.contact_copy_address}</span>
                </button>

                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-xl bg-[#D90429] hover:bg-[#b00320] text-white text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D90429] transition-all flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{t.contact_google_maps_btn}</span>
                </a>
              </div>

            </div>

            {/* Embedded Google Maps Box */}
            <div className="h-64 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm relative">
              <iframe
                title="Carte de localisation FEDA Centre de Formation Berrechid"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3334.8624128912!2d-7.587!3d33.265!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDE1JzU0LjAiTiA3wrAzNScxMy4yIlc!5e0!3m2!1sfr!2sma!4v1700000000000!5m2!1sfr!2sma"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: Registration Form */}
          <div className="lg:col-span-7">
            <div className="p-6 md:p-8 rounded-2xl bg-white dark:bg-[#020617] border border-slate-200 dark:border-slate-800 shadow-md">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mb-1">
                {t.form_title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
                Remplissez vos informations pour réserver votre place ou poser vos questions.
              </p>

              {formSubmitted ? (
                <div className="p-8 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 dark:text-emerald-400 mx-auto" />
                  <h4 className="font-extrabold text-lg text-emerald-900 dark:text-emerald-200">
                    {t.form_success_title}
                  </h4>
                  <p className="text-xs text-emerald-700 dark:text-emerald-300">
                    {t.form_success_msg}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full name */}
                    <div>
                      <label htmlFor="reg_fullName" className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                        {t.form_fullname} *
                      </label>
                      <input
                        id="reg_fullName"
                        type="text"
                        required
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Ex: Othmane Bennani"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-[#D90429] focus:outline-none"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label htmlFor="reg_phone" className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                        {t.form_phone} *
                      </label>
                      <input
                        id="reg_phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="06 XX XX XX XX"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-[#D90429] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email */}
                    <div>
                      <label htmlFor="reg_email" className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                        {t.form_email}
                      </label>
                      <input
                        id="reg_email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="exemple@email.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-[#D90429] focus:outline-none"
                      />
                    </div>

                    {/* Desired Course */}
                    <div>
                      <label htmlFor="reg_courseTitle" className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                        {t.form_course}
                      </label>
                      <select
                        id="reg_courseTitle"
                        value={courseTitle}
                        onChange={(e) => setCourseTitle(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-[#D90429] focus:outline-none"
                      >
                        <option value="">Sélectionner une formation</option>
                        {courses.map((c) => (
                          <option key={c.id} value={c.title[lang]}>
                            {c.title[lang]}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Level */}
                    <div>
                      <label htmlFor="reg_level" className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                        {t.form_level}
                      </label>
                      <select
                        id="reg_level"
                        value={level}
                        onChange={(e) => setLevel(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-[#D90429] focus:outline-none"
                      >
                        <option value="Débutant (A1)">Débutant (A1 / A2)</option>
                        <option value="Intermédiaire (B1)">Intermédiaire (B1 / B2)</option>
                        <option value="Avancé (C1)">Avancé (C1)</option>
                        <option value="Je ne sais pas (Test requis)">Je ne sais pas (Test à passer)</option>
                      </select>
                    </div>

                    {/* Preferred Schedule */}
                    <div>
                      <label htmlFor="reg_preferredSchedule" className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                        {t.form_schedule}
                      </label>
                      <select
                        id="reg_preferredSchedule"
                        value={preferredSchedule}
                        onChange={(e) => setPreferredSchedule(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-[#D90429] focus:outline-none"
                      >
                        <option value="Matin (09h - 12h)">Matin (09h00 - 12h00)</option>
                        <option value="Après-Midi (15h - 18h)">Après-Midi (15h00 - 18h00)</option>
                        <option value="Soir (18h30 - 21h)">Soir (18h30 - 21h00)</option>
                        <option value="Week-end (Samedi / Dimanche)">Week-end (Samedi / Dimanche)</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="reg_message" className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                      {t.form_message}
                    </label>
                    <textarea
                      id="reg_message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Précisez votre demande ou vos disponibilités..."
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-[#D90429] focus:outline-none resize-none"
                    />
                  </div>

                  {/* Privacy checkbox */}
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="checkbox"
                      id="privacyCheck"
                      checked={privacyAgreed}
                      onChange={(e) => setPrivacyAgreed(e.target.checked)}
                      className="w-4 h-4 rounded text-[#D90429] focus:ring-[#D90429]"
                    />
                    <label htmlFor="privacyCheck" className="text-[11px] text-slate-600 dark:text-slate-400">
                      {t.form_privacy}
                    </label>
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={!privacyAgreed || isSubmitting}
                    className="w-full py-3.5 rounded-xl bg-[#D90429] hover:bg-[#b00320] text-white font-extrabold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Envoi en cours... / جاري الإرسال</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>{t.form_submit}</span>
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
