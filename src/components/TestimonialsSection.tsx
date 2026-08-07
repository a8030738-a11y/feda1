import React from 'react';
import { Testimonial, Language } from '../types';
import { translations } from '../data/translations';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
  lang: Language;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ testimonials, lang }) => {
  const t = translations[lang];

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-[#F8FAFC] dark:bg-[#0F172A] transition-colors border-y border-slate-200/80 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200 font-extrabold text-xs">
            <Star className="w-4 h-4 text-[#F4B400] fill-current" />
            <span>{t.testimonials_google_badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            {t.testimonials_title}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            {t.testimonials_subtitle}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((rev) => (
            <div
              key={rev.id}
              className="p-6 rounded-2xl bg-white dark:bg-[#020617] border border-slate-200 dark:border-slate-800/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between relative"
            >
              <Quote className="w-10 h-10 text-slate-200 dark:text-slate-800 absolute top-4 right-4 pointer-events-none" />

              <div className="space-y-4">
                {/* 5-star Rating */}
                <div className="flex items-center gap-1 text-[#F4B400]">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic">
                  "{rev.comment[lang]}"
                </p>
              </div>

              {/* Student Footer */}
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3">
                <img
                  src={rev.avatar}
                  alt={rev.studentName}
                  loading="lazy"
                  decoding="async"
                  className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                />
                <div>
                  <div className="flex items-center gap-1">
                    <h3 className="font-extrabold text-xs text-slate-900 dark:text-white">
                      {rev.studentName}
                    </h3>
                    {rev.verified && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500 text-white" />
                    )}
                  </div>
                  <span className="text-[11px] text-[#D90429] font-bold block">
                    {rev.course[lang]}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
