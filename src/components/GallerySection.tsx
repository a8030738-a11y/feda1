import React, { useState } from 'react';
import { GalleryItem, Language } from '../types';
import { translations } from '../data/translations';
import { Image as ImageIcon, X, Maximize2 } from 'lucide-react';

interface GallerySectionProps {
  gallery: GalleryItem[];
  lang: Language;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ gallery, lang }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const t = translations[lang];

  const filteredGallery = activeCategory === 'all'
    ? gallery
    : gallery.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="py-16 md:py-24 bg-white dark:bg-[#020617] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <span className="text-xs font-black uppercase tracking-widest text-[#D90429] flex items-center justify-center gap-1.5">
            <ImageIcon className="w-4 h-4" /> Galerie Officielle FEDA
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            {t.gallery_title}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            {t.gallery_subtitle}
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D90429] ${
              activeCategory === 'all'
                ? 'bg-[#D90429] text-white shadow-md'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            {t.gallery_all}
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('classrooms')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D90429] ${
              activeCategory === 'classrooms'
                ? 'bg-[#D90429] text-white shadow-md'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            {t.gallery_classrooms}
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('students')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D90429] ${
              activeCategory === 'students'
                ? 'bg-[#D90429] text-white shadow-md'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            {t.gallery_students}
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('workshops')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D90429] ${
              activeCategory === 'workshops'
                ? 'bg-[#D90429] text-white shadow-md'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            {t.gallery_workshops}
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('certificates')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D90429] ${
              activeCategory === 'certificates'
                ? 'bg-[#D90429] text-white shadow-md'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            {t.gallery_certificates}
          </button>
        </div>

        {/* Gallery Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="group relative h-64 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 cursor-pointer shadow-sm hover:shadow-xl transition-all"
            >
              <img
                src={item.image}
                alt={item.title[lang]}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] uppercase font-bold text-[#F4B400] block mb-1">
                  {item.category}
                </span>
                <h3 className="font-bold text-sm leading-snug">
                  {item.title[lang]}
                </h3>
              </div>

              <div className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/60 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md cursor-pointer"
        >
          <div className="relative max-w-4xl w-full bg-transparent overflow-hidden rounded-2xl" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/80 text-white hover:bg-slate-800 transition-colors z-10"
              aria-label="Close image lightbox"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={selectedImage.image}
              alt={selectedImage.title[lang]}
              className="w-full max-h-[80vh] object-contain rounded-xl"
            />
            <div className="p-4 bg-slate-900 text-white text-center">
              <h3 className="font-bold text-lg">{selectedImage.title[lang]}</h3>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
