import React from 'react';
import { FedaLogo } from './FedaLogo';
import { X, CheckCircle2, Copy, Shield, Sparkles, BookOpen } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface BrandIdentityModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const BrandIdentityModal: React.FC<BrandIdentityModalProps> = ({ isOpen, onClose, lang }) => {
  const [copiedColor, setCopiedColor] = React.useState<string | null>(null);
  const t = translations[lang];

  if (!isOpen) return null;

  const handleCopyColor = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedColor(hex);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  const brandColors = [
    { name: 'Primary Crimson', hex: '#D90429', desc: 'Excellence, Passsion & Dynamisme', usage: 'Boutons principaux, Logo, Accents majeurs' },
    { name: 'Secondary Gold', hex: '#F4B400', desc: 'Prestige, Succès & Certification', usage: 'Badges de certification, étoiles, 5.0 Rating' },
    { name: 'Accent Energy', hex: '#FF6B00', desc: 'Innovation, Croissance & Vitalité', usage: 'Boutons WhatsApp, Puces d\'interaction, Cibles' },
    { name: 'Pure Canvas', hex: '#FFFFFF', desc: 'Fond Blanc Pur (Mode Clair)', usage: 'Fond principal du site (Règle Mode Clair)' },
    { name: 'Subtle Slate', hex: '#F8FAFC', desc: 'Sections Subtiles (Mode Clair)', usage: 'Cartes secondaires & alternances' },
    { name: 'Dark Navy', hex: '#020617', desc: 'Fond Sombre Élégan (Mode Nuit)', usage: 'Fond principal (Règle Mode Sombre)' },
    { name: 'Dark Card Slate', hex: '#0F172A', desc: 'Cartes Sombres (Mode Nuit)', usage: 'Cartes & Composants en Dark Mode' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white dark:bg-[#0F172A] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 my-8 transition-colors">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Close"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="flex items-center gap-3 mb-2 text-[#D90429] font-bold text-sm tracking-wider uppercase">
          <Sparkles className="w-4 h-4" />
          <span>FEDA Official Brand Guidelines & Style Guide</span>
        </div>
        
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white">
          {t.brand_identity_title}
        </h2>
        <p className="text-slate-600 dark:text-slate-400 mt-1 text-sm md:text-base">
          {t.brand_identity_desc}
        </p>

        {/* Section 1: Logo Showcase */}
        <div className="mt-8 space-y-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#D90429]" />
            1. Déclinaisons du Logo Officiel
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* White card variant */}
            <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 flex flex-col items-center justify-center gap-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Logo Horizontal Light</span>
              <FedaLogo variant="horizontal" size="md" isDarkTheme={false} />
            </div>

            {/* Dark card variant */}
            <div className="p-6 rounded-xl bg-[#020617] border border-slate-800 flex flex-col items-center justify-center gap-2">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Logo Horizontal Dark</span>
              <FedaLogo variant="horizontal" size="md" isDarkTheme={true} />
            </div>

            {/* Icon variant */}
            <div className="p-6 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center gap-2">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Insigne & Icone Seule</span>
              <FedaLogo variant="icon" size="lg" />
            </div>
          </div>
        </div>

        {/* Section 2: Color Palette */}
        <div className="mt-8 space-y-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#F4B400]" />
            2. Palette de Couleurs & Design Tokens
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {brandColors.map((color) => (
              <div
                key={color.name}
                className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center gap-3 shadow-xs hover:border-[#D90429] transition-all cursor-pointer group"
                onClick={() => handleCopyColor(color.hex)}
              >
                <div
                  className="w-10 h-10 rounded-lg shadow-inner shrink-0 border border-black/10"
                  style={{ backgroundColor: color.hex }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-900 dark:text-white truncate">{color.name}</span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {color.hex}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{color.desc}</p>
                </div>
                <button className="text-slate-400 group-hover:text-[#D90429] p-1">
                  {copiedColor === color.hex ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: Typography & Standards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div>
            <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-2">Typographie Officielle</h4>
            <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1.5">
              <li><strong className="text-slate-800 dark:text-slate-200">Français & Anglais :</strong> Plus Jakarta Sans / Inter</li>
              <li><strong className="text-slate-800 dark:text-slate-200">Arabe (RTL) :</strong> Cairo (أصلية وواضحة)</li>
              <li><strong className="text-slate-800 dark:text-slate-200">Hiérarchie :</strong> Contrastes nets, titres imposants, paragraphes lisibles (16px minimum).</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-2">Directives de Certification</h4>
            <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1.5">
              <li className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Titres officiels : Attestation de Formation / Certificat de Fin de Formation.
              </li>
              <li className="text-rose-600 dark:text-rose-400 font-semibold">
                ✖ Interdictions : Ne pas faire figurer de mentions non confirmées (TOEFL, DELF, IELTS, Goethe).
              </li>
            </ul>
          </div>
        </div>

        {/* Footer info */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-[#D90429] hover:bg-[#b00320] text-white font-semibold text-sm shadow-md transition-colors"
          >
            Fermer le guide
          </button>
        </div>
      </div>
    </div>
  );
};
