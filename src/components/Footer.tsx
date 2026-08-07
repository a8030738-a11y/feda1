import React from 'react';
import { FedaLogo } from './FedaLogo';
import { Language } from '../types';
import { translations } from '../data/translations';
import { Instagram, Facebook, MessageCircle, MapPin, Phone, Clock, Heart } from 'lucide-react';

interface FooterProps {
  lang: Language;
  onOpenAdminModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onOpenAdminModal
}) => {
  const t = translations[lang];

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand & Tagline */}
          <div className="lg:col-span-2 space-y-4">
            <FedaLogo variant="horizontal" size="md" isDarkTheme={true} />
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              {t.footer_tagline}
            </p>

            {/* Official Social Media Icons ONLY (TikTok, LinkedIn, YouTube hidden automatically) */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/centre_de_formation_feda/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-[#D90429] text-white flex items-center justify-center transition-colors"
                title="Instagram Officiel"
                aria-label="Instagram FEDA"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href="https://web.facebook.com/profile.php?id=61592703727684"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-[#1877F2] text-white flex items-center justify-center transition-colors"
                title="Facebook Officiel"
                aria-label="Facebook FEDA"
              >
                <Facebook className="w-4 h-4" />
              </a>

              <a
                href="https://wa.me/212648987275"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-emerald-600 text-white flex items-center justify-center transition-colors"
                title="WhatsApp Direct"
                aria-label="WhatsApp FEDA"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="font-extrabold text-xs text-white uppercase tracking-wider">
              {t.footer_quick_links}
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#home" className="hover:text-white transition-colors">{t.nav_home}</a></li>
              <li><a href="#courses" className="hover:text-white transition-colors">{t.nav_courses}</a></li>
              <li><a href="#languages" className="hover:text-white transition-colors">{t.nav_languages}</a></li>
              <li><a href="#professional" className="hover:text-white transition-colors">{t.nav_pro}</a></li>
              <li><a href="#teachers" className="hover:text-white transition-colors">{t.nav_teachers}</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">{t.nav_gallery}</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">{t.nav_testimonials}</a></li>
            </ul>
          </div>

          {/* Col 3: Legal & Brand */}
          <div className="space-y-3">
            <h4 className="font-extrabold text-xs text-white uppercase tracking-wider">
              {t.footer_legal}
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#contact" className="hover:text-white transition-colors">{t.footer_privacy}</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">{t.footer_terms}</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">{t.footer_cookies}</a></li>
            </ul>
          </div>

          {/* Col 4: Official Address & Hours */}
          <div className="space-y-3">
            <h4 className="font-extrabold text-xs text-white uppercase tracking-wider">
              Berrechid 26100
            </h4>
            <div className="space-y-2 text-xs text-slate-400">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D90429] shrink-0 mt-0.5" />
                <span>3ème Étage, Appt N°11, Résidence Haj Ahmed, Bd Mohamed V</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#F4B400] shrink-0" />
                <span>+212 648 98 72 75</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#FF6B00] shrink-0" />
                <span>Lun - Sam: 08h30 - 22h30</span>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Rights & Discrete Admin Access Link */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {t.footer_rights}</p>
          
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              Conçu avec <Heart className="w-3.5 h-3.5 text-[#D90429] fill-current" /> pour la réussite des étudiants à Berrechid
            </span>

            {/* Discrete Admin Link (As required, separate and discrete) */}
            <button
              onClick={onOpenAdminModal}
              className="text-slate-600 hover:text-slate-400 text-[10px] underline"
            >
              {t.footer_admin_access}
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
