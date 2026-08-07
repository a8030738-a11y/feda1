import React from 'react';
import { Teacher, Language } from '../types';
import { translations } from '../data/translations';
import { Award, Globe, MessageSquare } from 'lucide-react';

interface TeachersSectionProps {
  teachers: Teacher[];
  lang: Language;
}

export const TeachersSection: React.FC<TeachersSectionProps> = ({ teachers, lang }) => {
  const t = translations[lang];

  return (
    <section id="teachers" className="py-16 md:py-24 bg-[#F8FAFC] dark:bg-[#0F172A] transition-colors border-y border-slate-200/80 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-black uppercase tracking-widest text-[#D90429] flex items-center justify-center gap-1.5">
            <Award className="w-4 h-4" /> Équipe Pédagogique
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            {t.teachers_title}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            {t.teachers_subtitle}
          </p>
        </div>

        {/* Teachers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teachers.map((teacher) => (
            <div
              key={teacher.id}
              className="rounded-2xl bg-white dark:bg-[#020617] border border-slate-200 dark:border-slate-800/80 shadow-xs hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col group"
            >
              {/* Photo & Exp badge */}
              <div className="relative h-60 overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={teacher.avatar}
                  alt={teacher.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                  <h3 className="font-bold text-white tracking-wide text-xs">
                    {teacher.name}
                  </h3>
                  <span className="px-2 py-0.5 rounded-full bg-[#D90429] font-extrabold text-[10px] shadow-sm">
                    {teacher.experienceYears}+ {t.teachers_exp}
                  </span>
                </div>
              </div>

              {/* Body Info */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-xs font-bold text-[#F4B400] block mb-1">
                    {teacher.role[lang]}
                  </span>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {teacher.bio[lang]}
                  </p>
                </div>

                {/* Spoken Languages Pills */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                  <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    <Globe className="w-3.5 h-3.5 text-[#FF6B00]" />
                    <span>{t.teachers_langs}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {teacher.languagesSpoken.map((l, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-semibold"
                      >
                        {l}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
