import React from 'react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { ArrowRight, MessageCircle, Star, Users, Award, BookOpen, CheckCircle2 } from 'lucide-react';

interface HeroSectionProps {
  lang: Language;
  onOpenRegisterModal: () => void;
  onOpenCallbackModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  onOpenRegisterModal,
  onOpenCallbackModal
}) => {
  const t = translations[lang];

  const handleScrollToCourses = (e: React.MouseEvent) => {
    e.preventDefault();
    const coursesEl = document.querySelector('#courses');
    if (coursesEl) {
      coursesEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const whatsappUrl = "https://wa.me/212648987275?text=" + encodeURIComponent(
    lang === 'ar'
      ? "مرحباً مركز FEDA للتكوين ببرشيد، أود الاستفسار عن التسجيل والدورات المتاحة."
      : "Bonjour FEDA Centre de Formation Berrechid, je souhaite me renseigner sur vos inscriptions et cours disponibles."
  );

  return (
    <section id="home" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-white dark:bg-[#020617] transition-colors">
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D90429]/5 dark:bg-[#D90429]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-[#F4B400]/5 dark:bg-[#F4B400]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Text Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left rtl:lg:text-right">
            {/* Trust badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-amber-800 dark:text-amber-300 font-bold text-xs shadow-xs">
              <Star className="w-4 h-4 text-[#F4B400] fill-[#F4B400]" />
              <span>{t.hero_badge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.15]">
              {t.hero_title}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D90429] via-[#FF6B00] to-[#F4B400]">
                {t.hero_title_highlight}
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 font-medium max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {t.hero_subtitle}
            </p>

            {/* Key feature pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/80">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Attestations Homologuées
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/80">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Groupes Réduits (Max 10)
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/80">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Berrechid Centre-Ville
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                type="button"
                onClick={onOpenRegisterModal}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#D90429] hover:bg-[#b00320] text-white font-extrabold text-base shadow-lg hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D90429] transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 group"
              >
                <span>{t.hero_cta_primary}</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform rtl:group-hover:-translate-x-1" />
              </button>

              <a
                href="#courses"
                onClick={handleScrollToCourses}
                className="w-full sm:w-auto px-6 py-4 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/80 dark:hover:bg-slate-800 text-slate-900 dark:text-white font-bold text-base border border-slate-200 dark:border-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D90429] transition-all text-center"
              >
                {t.hero_cta_secondary}
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>{t.hero_cta_whatsapp}</span>
              </a>
            </div>

            {/* Secondary Callback trigger */}
            <div className="pt-2 text-center lg:text-left rtl:lg:text-right">
              <button
                type="button"
                onClick={onOpenCallbackModal}
                className="text-xs text-slate-600 dark:text-slate-300 hover:text-[#D90429] dark:hover:text-[#D90429] font-medium underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D90429] rounded"
              >
                {t.callback_modal_title}
              </button>
            </div>
          </div>

          {/* Right Column Image & Animated Card Overlay */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer decorative ring */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-[#D90429] via-[#F4B400] to-[#FF6B00] opacity-30 blur-xl" />

              <div className="relative rounded-2xl overflow-hidden border-2 border-slate-200 dark:border-slate-800 shadow-2xl bg-white dark:bg-[#0F172A]">
                <img
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=70"
                  alt="Étudiants FEDA Centre de Formation Berrechid"
                  width={600}
                  height={420}
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-[420px] object-cover"
                />

                {/* Floating Glass Stat Overlay Badge 1 */}
                <div className="absolute top-4 left-4 p-3.5 rounded-xl glass-panel shadow-lg border border-white/40 dark:border-slate-700/50 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#D90429] text-white flex items-center justify-center font-bold text-lg">
                    5.0
                  </div>
                  <div>
                    <div className="flex items-center gap-0.5 text-[#F4B400]">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                    </div>
                    <span className="text-xs font-bold text-slate-900 dark:text-white">Avis Google Vérifiés</span>
                  </div>
                </div>

                {/* Floating Glass Stat Overlay Badge 2 */}
                <div className="absolute bottom-4 right-4 p-4 rounded-xl glass-panel shadow-lg border border-white/40 dark:border-slate-700/50 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-600 text-white flex items-center justify-center">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="block font-black text-slate-900 dark:text-white text-sm">1200+ Diplômés</span>
                    <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300">Berrechid & Région</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Statistics Grid */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-4 p-2">
            <div className="w-12 h-12 rounded-xl bg-[#D90429]/10 text-[#D90429] flex items-center justify-center shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <span className="block font-black text-2xl text-slate-900 dark:text-white">1,200+</span>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t.hero_stat_students}</span>
            </div>
          </div>

          <div className="flex items-center gap-4 p-2">
            <div className="w-12 h-12 rounded-xl bg-[#F4B400]/10 text-[#F4B400] flex items-center justify-center shrink-0">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <span className="block font-black text-2xl text-slate-900 dark:text-white">15+</span>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t.hero_stat_courses}</span>
            </div>
          </div>

          <div className="flex items-center gap-4 p-2">
            <div className="w-12 h-12 rounded-xl bg-[#FF6B00]/10 text-[#FF6B00] flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <span className="block font-black text-2xl text-slate-900 dark:text-white">12+</span>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t.hero_stat_teachers}</span>
            </div>
          </div>

          <div className="flex items-center gap-4 p-2">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-[#F4B400] flex items-center justify-center shrink-0">
              <Star className="w-6 h-6 fill-current" />
            </div>
            <div>
              <span className="block font-black text-2xl text-slate-900 dark:text-white">5.0 / 5</span>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t.hero_stat_rating}</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
