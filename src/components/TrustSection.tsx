import React from 'react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { GraduationCap, Users, Clock, Award, Laptop, Briefcase } from 'lucide-react';

interface TrustSectionProps {
  lang: Language;
}

export const TrustSection: React.FC<TrustSectionProps> = ({ lang }) => {
  const t = translations[lang];

  const pillars = [
    {
      icon: GraduationCap,
      color: 'text-[#D90429]',
      bgColor: 'bg-[#D90429]/10',
      title: t.trust_pillar1_title,
      desc: t.trust_pillar1_desc
    },
    {
      icon: Users,
      color: 'text-[#F4B400]',
      bgColor: 'bg-[#F4B400]/10',
      title: t.trust_pillar2_title,
      desc: t.trust_pillar2_desc
    },
    {
      icon: Clock,
      color: 'text-[#FF6B00]',
      bgColor: 'bg-[#FF6B00]/10',
      title: t.trust_pillar3_title,
      desc: t.trust_pillar3_desc
    },
    {
      icon: Award,
      color: 'text-emerald-600 dark:text-emerald-400',
      bgColor: 'bg-emerald-500/10',
      title: t.trust_pillar4_title,
      desc: t.trust_pillar4_desc
    },
    {
      icon: Laptop,
      color: 'text-sky-600 dark:text-sky-400',
      bgColor: 'bg-sky-500/10',
      title: t.trust_pillar5_title,
      desc: t.trust_pillar5_desc
    },
    {
      icon: Briefcase,
      color: 'text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-500/10',
      title: t.trust_pillar6_title,
      desc: t.trust_pillar6_desc
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-[#F8FAFC] dark:bg-[#0F172A] border-y border-slate-200/80 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-black uppercase tracking-widest text-[#D90429]">
            FEDA Excellence
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
            {t.trust_title}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            {t.trust_subtitle}
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white dark:bg-[#020617] border border-slate-200 dark:border-slate-800/80 shadow-xs hover:shadow-md hover:border-[#D90429]/40 transition-all duration-300 group"
              >
                <div className={`w-12 h-12 rounded-xl ${pillar.bgColor} ${pillar.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
