/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Shield, TrendingUp, Percent, ArrowRight } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS, HERO_IMAGE } from '../data';

interface HeroProps {
  language: Language;
  forceMobile?: boolean;
}

export default function Hero({ language, forceMobile }: HeroProps) {
  const t = TRANSLATIONS[language];

  return (
    <section id="hero" className="relative bg-slate-950 text-white overflow-hidden min-h-[85vh] flex items-center">
      
      {/* Background Image with Deep Overlays */}
      <div className="absolute inset-0 z-0">
        <img 
          src={HERO_IMAGE} 
          alt="London Skyline Sunset" 
          className="w-full h-full object-cover opacity-35 object-center scale-105"
          referrerPolicy="no-referrer"
        />
        {/* Dark gradients to ensure absolute contrast for text */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className={`grid grid-cols-1 ${forceMobile ? '' : 'lg:grid-cols-12'} gap-12 items-center`}>
          
          {/* Main Hero Copy */}
          <div className={`${forceMobile ? '' : 'lg:col-span-7'} space-y-8`}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 px-3 py-1.5 bg-brand-gold/20 border border-brand-gold/40 rounded-none animate-none"
            >
              <span className="w-2 h-2 bg-brand-gold animate-pulse"></span>
              <span className="text-xs font-title font-bold tracking-widest text-brand-gold-light uppercase">
                {t.brandTagline}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-display font-medium leading-tight tracking-tight text-white animate-none"
            >
              {t.heroTitle}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg sm:text-xl text-slate-300 max-w-2xl font-light leading-relaxed font-sans animate-none"
            >
              {t.heroSubtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 pt-4 animate-none"
            >
              <a
                href="#properties"
                className="inline-flex items-center justify-center px-8 py-4 font-title font-bold tracking-wider uppercase bg-brand-gold text-white hover:bg-brand-gold-dark rounded-none shadow-xl transition-all duration-200"
              >
                {t.heroCTA}
                <ArrowRight className="ml-2 w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 font-title font-semibold tracking-wider uppercase border border-slate-700 hover:border-brand-gold text-white hover:text-brand-gold bg-slate-900/40 hover:bg-slate-900/80 rounded-none transition-all duration-200"
              >
                {t.heroContactCTA}
              </a>
            </motion.div>
          </div>

          {/* Quick Stats Column - Geometric Balance Styled */}
          <div className={forceMobile ? 'w-full' : 'lg:col-span-5'}>
            <div className="grid grid-cols-1 gap-6">
              
              {/* Stat 1 */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex items-start p-6 bg-brand-navy-dark/90 border border-brand-gold/20 shadow-2xl hover:border-brand-gold/50 transition-all duration-300 rounded-none"
              >
                <div className="p-3 bg-brand-gold/10 text-brand-gold mr-4 rounded-none">
                  <Percent className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-display font-medium text-white">
                    {t.statsYield}
                  </h3>
                  <p className="text-sm text-slate-400 mt-0.5">
                    {t.statsYieldDesc}
                  </p>
                </div>
              </motion.div>

              {/* Stat 2 */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex items-start p-6 bg-brand-navy-dark/90 border border-brand-gold/20 shadow-2xl hover:border-brand-gold/50 transition-all duration-300 rounded-none"
              >
                <div className="p-3 bg-brand-gold/10 text-brand-gold mr-4 rounded-none">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-display font-medium text-white">
                    {t.statsGrowth}
                  </h3>
                  <p className="text-sm text-slate-400 mt-0.5">
                    {t.statsGrowthDesc}
                  </p>
                </div>
              </motion.div>

              {/* Stat 3 */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="flex items-start p-6 bg-brand-navy-dark/90 border border-brand-gold/20 shadow-2xl hover:border-brand-gold/50 transition-all duration-300 rounded-none"
              >
                <div className="p-3 bg-brand-gold/10 text-brand-gold mr-4 rounded-none">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-display font-medium text-white">
                    {t.statsSecure}
                  </h3>
                  <p className="text-sm text-slate-400 mt-0.5">
                    {t.statsSecureDesc}
                  </p>
                </div>
              </motion.div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
