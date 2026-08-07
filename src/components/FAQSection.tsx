import React, { useState } from 'react';
import { FAQItem, Language } from '../types';
import { translations } from '../data/translations';
import { HelpCircle, ChevronDown, Search } from 'lucide-react';

interface FAQSectionProps {
  faqs: FAQItem[];
  lang: Language;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ faqs, lang }) => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqs[0]?.id || null);
  const [searchQuery, setSearchQuery] = useState('');

  const t = translations[lang];

  const filteredFaqs = faqs.filter((faq) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      faq.question[lang].toLowerCase().includes(q) ||
      faq.answer[lang].toLowerCase().includes(q)
    );
  });

  return (
    <section id="faq" className="py-16 md:py-24 bg-white dark:bg-[#020617] transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center space-y-3 mb-10">
          <span className="text-xs font-black uppercase tracking-widest text-[#D90429] flex items-center justify-center gap-1.5">
            <HelpCircle className="w-4 h-4" /> Questions Fréquentes
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            {t.faq_title}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            {t.faq_subtitle}
          </p>
        </div>

        {/* Search FAQ */}
        <div className="relative mb-8 max-w-xl mx-auto">
          <label htmlFor="faq-search" className="sr-only">Rechercher dans les FAQ</label>
          <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 rtl:right-3.5 rtl:left-auto pointer-events-none" />
          <input
            id="faq-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.faq_search}
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:ring-2 focus:ring-[#D90429] focus:outline-none rtl:pr-11 rtl:pl-4"
          />
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800/80 overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  className="w-full p-5 text-left rtl:text-right flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-900 dark:text-white hover:text-[#D90429] dark:hover:text-[#D90429] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D90429] transition-colors"
                >
                  <span>{faq.question[lang]}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#D90429]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-200/50 dark:border-slate-800/50">
                    {faq.answer[lang]}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
