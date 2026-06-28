/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Globe, Building } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data';

interface HeaderProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  showAdmin: boolean;
  setShowAdmin: (show: boolean) => void;
  inquiryCount: number;
  forceMobile?: boolean;
}

export default function Header({ 
  language, 
  setLanguage, 
  showAdmin, 
  setShowAdmin,
  inquiryCount,
  forceMobile
}: HeaderProps) {
  const t = TRANSLATIONS[language];

  return (
    <header id="app-header" className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand in Geometric Balance design */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-3 cursor-pointer animate-none"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="w-10 h-10 bg-brand-navy flex items-center justify-center text-white font-display text-2xl font-bold italic shadow-sm shrink-0">
              C
            </div>
            <div>
              <span className="block text-xl font-display font-bold tracking-wider text-brand-navy leading-none">
                CARRICK
              </span>
              <span className="block text-[9px] font-title font-bold tracking-[0.2em] text-brand-gold uppercase mt-1">
                PROPERTIES & INVESTMENT
              </span>
            </div>
          </motion.div>

          {/* Desktop Navigation Links - Geometric Balance Styled */}
          <nav className={`hidden ${forceMobile ? '' : 'md:flex'} items-center space-x-8`}>
            <a 
              href="#properties" 
              className="text-sm font-medium text-slate-600 hover:text-brand-navy transition-colors duration-200"
            >
              {t.navProperties}
            </a>
            <a 
              href="#benefits" 
              className="text-sm font-medium text-slate-600 hover:text-brand-navy transition-colors duration-200"
            >
              {t.navHome}
            </a>
            <a 
              href="#guide" 
              className="text-sm font-medium text-slate-600 hover:text-brand-navy transition-colors duration-200"
            >
              {t.navGuide}
            </a>
            <a 
              href="#contact" 
              className="text-sm font-medium text-slate-600 hover:text-brand-navy transition-colors duration-200"
            >
              {t.navContact}
            </a>
          </nav>

          {/* Controls Panel */}
          <div className="flex items-center space-x-4 shrink-0">
            
            {/* Admin Leads View Toggle (Inconspicuous but available for testing) */}
            <button
              onClick={() => setShowAdmin(!showAdmin)}
              className={`text-xs px-3.5 py-2 rounded-lg font-medium transition-all duration-300 ${
                showAdmin 
                  ? 'bg-brand-gold text-slate-950 shadow-md' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-brand-navy'
              }`}
            >
              💼 {language === 'en' ? 'CRM' : 'Quản trị CRM'}
              {inquiryCount > 0 && (
                <span className="ml-1.5 px-1.5 py-0.5 text-[10px] font-bold bg-red-500 text-white rounded-full">
                  {inquiryCount}
                </span>
              )}
            </button>

            {/* Language Selector */}
            <div className="flex items-center bg-slate-100 rounded-full p-1 border border-slate-200 shrink-0">
              <button
                onClick={() => setLanguage('en')}
                className={`flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-bold transition-all ${
                  language === 'en'
                    ? 'bg-white text-brand-navy shadow-sm'
                    : 'text-slate-400 hover:text-slate-700'
                }`}
              >
                <span>🇬🇧</span>
                <span className="hidden sm:inline">EN</span>
              </button>
              <button
                onClick={() => setLanguage('vi')}
                className={`flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-bold transition-all ${
                  language === 'vi'
                    ? 'bg-white text-brand-navy shadow-sm'
                    : 'text-slate-400 hover:text-slate-700'
                }`}
              >
                <span>🇻🇳</span>
                <span className="hidden sm:inline">VI</span>
              </button>
            </div>

            {/* Main Consultation CTA */}
            <a
              href="#contact"
              className={`hidden ${forceMobile ? '' : 'lg:inline-flex'} items-center justify-center px-5 py-2.5 text-xs font-title font-bold tracking-wider uppercase bg-brand-navy text-white hover:bg-brand-navy-light rounded-none shadow-md transition-all duration-200`}
            >
              {language === 'en' ? 'Get Consultation' : 'Tư Vấn Ngay'}
            </a>
          </div>

        </div>
      </div>
    </header>
  );
}
