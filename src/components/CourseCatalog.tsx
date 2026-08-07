import React, { useState } from 'react';
import { Course, Language, CourseCategory } from '../types';
import { translations } from '../data/translations';
import { Search, Filter, BookOpen, Clock, Award, ChevronRight, X, CheckCircle2, Sparkles, UserCheck } from 'lucide-react';

interface CourseCatalogProps {
  courses: Course[];
  lang: Language;
  onSelectCourseForRegistration: (course: Course) => void;
}

export const CourseCatalog: React.FC<CourseCatalogProps> = ({
  courses,
  lang,
  onSelectCourseForRegistration
}) => {
  const [activeCategory, setActiveCategory] = useState<CourseCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevelFilter, setSelectedLevelFilter] = useState<string>('all');
  const [selectedCourseDetail, setSelectedCourseDetail] = useState<Course | null>(null);

  const t = translations[lang];

  // Filter logic
  const filteredCourses = courses.filter((course) => {
    // Category check
    if (activeCategory !== 'all' && course.category !== activeCategory) {
      return false;
    }

    // Search query check
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const titleMatch = course.title[lang].toLowerCase().includes(q);
      const descMatch = course.shortDescription[lang].toLowerCase().includes(q);
      const subCategoryMatch = course.subcategory?.toLowerCase().includes(q);
      if (!titleMatch && !descMatch && !subCategoryMatch) return false;
    }

    // Level check
    if (selectedLevelFilter !== 'all') {
      const levelText = course.level[lang].toLowerCase();
      if (selectedLevelFilter === 'beginner' && !levelText.includes('débutant') && !levelText.includes('مبتدئ') && !levelText.includes('beginner')) {
        return false;
      }
      if (selectedLevelFilter === 'inter' && !levelText.includes('intermédiaire') && !levelText.includes('متوسط') && !levelText.includes('intermediate')) {
        return false;
      }
    }

    return true;
  });

  return (
    <section id="courses" className="py-16 md:py-24 bg-white dark:bg-[#020617] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-black uppercase tracking-widest text-[#D90429] flex items-center justify-center gap-1.5">
            <BookOpen className="w-4 h-4" /> Catalogue Officiel FEDA
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            {t.courses_title}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            {t.courses_subtitle}
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="space-y-4 mb-10">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-4">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeCategory === 'all'
                  ? 'bg-[#D90429] text-white shadow-md'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {t.courses_tab_all}
            </button>

            <button
              onClick={() => setActiveCategory('languages')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeCategory === 'languages'
                  ? 'bg-[#D90429] text-white shadow-md'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {t.courses_tab_languages}
            </button>

            <button
              onClick={() => setActiveCategory('professional')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeCategory === 'professional'
                  ? 'bg-[#D90429] text-white shadow-md'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {t.courses_tab_pro}
            </button>

            <button
              onClick={() => setActiveCategory('kids')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeCategory === 'kids'
                  ? 'bg-[#D90429] text-white shadow-md'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {t.courses_tab_kids}
            </button>
          </div>

          {/* Search & Level Dropdown */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 max-w-4xl mx-auto">
            <div className="relative md:col-span-8">
              <label htmlFor="course-search" className="sr-only">Rechercher une formation</label>
              <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 rtl:right-3.5 rtl:left-auto pointer-events-none" />
              <input
                id="course-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.courses_search_placeholder}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:ring-2 focus:ring-[#D90429] focus:outline-none transition-all rtl:pr-11 rtl:pl-4"
              />
            </div>

            <div className="md:col-span-4 relative">
              <label htmlFor="level-filter" className="sr-only">Filtrer par niveau</label>
              <Filter className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 rtl:right-3.5 rtl:left-auto pointer-events-none" />
              <select
                id="level-filter"
                value={selectedLevelFilter}
                onChange={(e) => setSelectedLevelFilter(e.target.value)}
                className="w-full pl-10 pr-8 py-3 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-[#D90429] focus:outline-none appearance-none rtl:pr-10 rtl:pl-8"
              >
                <option value="all">{t.courses_filter_level}</option>
                <option value="beginner">{t.courses_level_beginner}</option>
                <option value="inter">{t.courses_level_inter}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Courses Grid */}
        {filteredCourses.length === 0 ? (
          <div className="text-center py-12 p-8 rounded-2xl border border-dashed border-slate-300 dark:border-slate-800">
            <BookOpen className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <p className="text-slate-600 dark:text-slate-400 font-semibold text-base">
              Aucune formation ne correspond à votre recherche.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
                setSelectedLevelFilter('all');
              }}
              className="mt-3 text-xs font-bold text-[#D90429] underline"
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <div
                key={course.id}
                className="group rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-[#D90429]/40 transition-all duration-300 flex flex-col overflow-hidden"
              >
                {/* Course Image & Badge */}
                <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={course.image}
                    alt={course.title[lang]}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                    {course.popular && (
                      <span className="px-2.5 py-1 rounded-md bg-[#D90429] text-white font-extrabold text-[10px] uppercase tracking-wider shadow-md">
                        Populaire
                      </span>
                    )}
                    <span className="px-2.5 py-1 rounded-md bg-slate-900/80 backdrop-blur-md text-white font-semibold text-[10px]">
                      {course.subcategory || course.category}
                    </span>
                  </div>

                  {/* Certificate Tag */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-[11px] font-medium">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#F4B400]" /> {course.duration[lang]}
                    </span>
                    <span className="flex items-center gap-1 font-semibold text-emerald-300">
                      <Award className="w-3.5 h-3.5" /> Attestation
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-[11px] font-bold text-[#F4B400] uppercase tracking-wider block mb-1">
                      {course.level[lang]}
                    </span>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white leading-snug group-hover:text-[#D90429] transition-colors">
                      {course.title[lang]}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                      {course.shortDescription[lang]}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
                    <button
                      onClick={() => setSelectedCourseDetail(course)}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs transition-colors flex items-center justify-center gap-1"
                    >
                      <span>{t.courses_view_details}</span>
                      <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
                    </button>

                    <button
                      onClick={() => onSelectCourseForRegistration(course)}
                      className="py-2.5 px-4 rounded-xl bg-[#D90429] hover:bg-[#b00320] text-white font-bold text-xs shadow-md transition-all shrink-0"
                    >
                      {t.courses_register_now}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Course Detail Modal */}
      {selectedCourseDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-3xl bg-white dark:bg-[#0F172A] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 my-8 transition-colors">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedCourseDetail(null)}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-2 text-xs font-bold text-[#D90429] uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Programme Certifiant FEDA Berrechid</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-2">
              {selectedCourseDetail.title[lang]}
            </h2>

            <div className="flex flex-wrap gap-3 text-xs font-semibold text-slate-600 dark:text-slate-300 mb-6">
              <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800">
                Niveau : {selectedCourseDetail.level[lang]}
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800">
                Durée : {selectedCourseDetail.duration[lang]}
              </span>
              <span className="px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-700 dark:text-amber-300">
                Régime : {selectedCourseDetail.schedule[lang]}
              </span>
            </div>

            {/* Description */}
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
              {selectedCourseDetail.fullDescription[lang]}
            </p>

            {/* Objectives */}
            <div className="space-y-3 mb-6">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                {t.course_modal_objectives}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300">
                {selectedCourseDetail.objectives[lang].map((obj, index) => (
                  <li key={index} className="flex items-start gap-2 p-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D90429] mt-1.5 shrink-0" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Modules / Syllabus */}
            <div className="space-y-3 mb-6">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#F4B400]" />
                {t.course_modal_modules}
              </h3>
              <div className="space-y-2">
                {selectedCourseDetail.modules[lang].map((mod, index) => (
                  <div key={index} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-800 dark:text-slate-200 flex items-center gap-3">
                    <span className="w-6 h-6 rounded-lg bg-[#D90429]/10 text-[#D90429] font-bold text-xs flex items-center justify-center shrink-0">
                      {index + 1}
                    </span>
                    <span>{mod}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Certification Badge Box */}
            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 mb-6 flex items-center gap-3">
              <Award className="w-8 h-8 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <div>
                <span className="block font-bold text-xs text-emerald-900 dark:text-emerald-300">
                  {t.course_modal_certificate}
                </span>
                <span className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
                  {selectedCourseDetail.certificateType[lang]}
                </span>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setSelectedCourseDetail(null)}
                className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                {t.course_modal_close}
              </button>

              <button
                onClick={() => {
                  const courseToReg = selectedCourseDetail;
                  setSelectedCourseDetail(null);
                  onSelectCourseForRegistration(courseToReg);
                }}
                className="px-6 py-2.5 rounded-xl bg-[#D90429] hover:bg-[#b00320] text-white font-extrabold text-xs shadow-md transition-all flex items-center gap-2"
              >
                <UserCheck className="w-4 h-4" />
                <span>{t.courses_register_now}</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
