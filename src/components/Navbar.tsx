import React, { useState, useEffect } from 'react';
import { FedaLogo } from './FedaLogo';
import { Language } from '../types';
import { translations } from '../data/translations';
import { Globe, Sun, Moon, Phone, Menu, X, ChevronDown } from 'lucide-react';

interface NavbarProps {
  lang: Language;
  onLanguageChange: (newLang: Language) => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  onOpenRegisterModal: () => void;
  onOpenAdminModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onLanguageChange,
  isDarkMode,
  onToggleTheme,
  onOpenRegisterModal,
  onOpenAdminModal
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const t = translations[lang];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: t.nav_home, href: '#home' },
    { label: t.nav_courses, href: '#courses' },
    { label: t.nav_languages, href: '#languages' },
    { label: t.nav_pro, href: '#professional' },
    { label: t.nav_teachers, href: '#teachers' },
    { label: t.nav_gallery, href: '#gallery' },
    { label: t.nav_testimonials, href: '#testimonials' },
    { label: t.nav_faq, href: '#faq' },
    { label: t.nav_contact, href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetEl = document.querySelector(href);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 dark:bg-[#020617]/95 backdrop-blur-md shadow-md py-3 border-b border-slate-200/80 dark:border-slate-800/80'
          : 'bg-white/80 dark:bg-[#020617]/80 backdrop-blur-xs py-4 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="flex items-center gap-2 group">
          <FedaLogo variant="horizontal" size="md" isDarkTheme={isDarkMode} />
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-xs xl:text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-[#D90429] dark:hover:text-[#D90429] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D90429] rounded-md px-1 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Switcher */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              aria-expanded={langDropdownOpen}
              aria-label="Sélectionner la langue"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D90429] transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-[#F4B400]" />
              <span className="uppercase">{lang}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {langDropdownOpen && (
              <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-[#0F172A] rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 py-1 z-50">
                <button
                  type="button"
                  onClick={() => {
                    onLanguageChange('fr');
                    setLangDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-xs font-semibold flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D90429] ${
                    lang === 'fr' ? 'text-[#D90429] font-bold' : 'text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <span>Français</span>
                  <span className="text-[10px] text-slate-400">FR</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onLanguageChange('ar');
                    setLangDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-xs font-semibold flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D90429] ${
                    lang === 'ar' ? 'text-[#D90429] font-bold' : 'text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <span>العربية</span>
                  <span className="text-[10px] text-slate-400">AR</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onLanguageChange('en');
                    setLangDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-xs font-semibold flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D90429] ${
                    lang === 'en' ? 'text-[#D90429] font-bold' : 'text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <span>English</span>
                  <span className="text-[10px] text-slate-400">EN</span>
                </button>
              </div>
            )}
          </div>

          {/* Theme Switcher */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D90429] transition-colors"
            title="Toggle Light/Dark Theme"
            aria-label="Changer de thème"
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-[#F4B400]" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>

          {/* Primary CTA button */}
          <button
            type="button"
            onClick={onOpenRegisterModal}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[#D90429] hover:bg-[#b00320] text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D90429] transition-all transform hover:-translate-y-0.5"
          >
            {t.nav_register}
          </button>

          {/* Mobile menu trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D90429]"
            aria-label="Afficher le menu de navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-[#020617] border-b border-slate-200 dark:border-slate-800 px-4 pt-3 pb-6 space-y-3 shadow-xl">
          <div className="grid grid-cols-2 gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-xs font-semibold py-2 px-3 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-[#D90429]"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-2 pt-1">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRegisterModal();
              }}
              className="w-full text-center py-3 rounded-xl bg-[#D90429] text-white font-bold text-sm shadow-md"
            >
              {t.nav_register}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
