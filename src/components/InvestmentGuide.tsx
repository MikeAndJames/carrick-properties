/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Shield, Percent, TrendingUp, GraduationCap, 
  BookOpen, FileText, CheckCircle2, ChevronRight 
} from 'lucide-react';
import { Language } from '../types';
import { BENEFITS, PURCHASE_STEPS, TRANSLATIONS } from '../data';

interface InvestmentGuideProps {
  language: Language;
  forceMobile?: boolean;
}

export default function InvestmentGuide({ language, forceMobile }: InvestmentGuideProps) {
  const t = TRANSLATIONS[language];

  // Helper to map icon string to Lucide icon component
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shield':
        return <Shield className="w-6 h-6" />;
      case 'Percent':
        return <Percent className="w-6 h-6" />;
      case 'TrendingUp':
        return <TrendingUp className="w-6 h-6" />;
      case 'GraduationCap':
        return <GraduationCap className="w-6 h-6" />;
      default:
        return <BookOpen className="w-6 h-6" />;
    }
  };

  return (
    <div id="guide" className="bg-white text-slate-800 py-24 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* ================= BENEFITS SECTION ================= */}
        <section id="benefits" className="scroll-mt-24">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-medium text-brand-navy mb-4">
              {t.benefitsTitle}
            </h2>
            <p className="text-slate-500 font-light text-base leading-relaxed font-sans">
              {t.benefitsSubtitle}
            </p>
            <div className="w-16 h-0.5 bg-brand-gold mx-auto mt-6"></div>
          </div>

          {/* Benefits Grid */}
          <div className={`grid grid-cols-1 ${forceMobile ? '' : 'md:grid-cols-2 lg:grid-cols-4'} gap-8`}>
            {BENEFITS.map((benefit, index) => (
              <motion.div
                key={benefit.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 rounded-none bg-[#f8f9fa] border border-slate-200 hover:border-brand-gold/60 hover:bg-white hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="p-3 bg-brand-gold/10 text-brand-gold rounded-none w-fit mb-6">
                    {renderIcon(benefit.icon)}
                  </div>
                  <h3 className="text-lg font-display font-medium text-brand-navy mb-3">
                    {benefit.title[language]}
                  </h3>
                  <p className="text-sm text-slate-500 font-light leading-relaxed font-sans">
                    {benefit.description[language]}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ================= PURCHASE STEPS SECTION ================= */}
        <section className="scroll-mt-24 pt-24 border-t border-slate-200">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-medium text-brand-navy mb-4">
              {t.guideTitle}
            </h2>
            <p className="text-slate-500 font-light text-base leading-relaxed font-sans">
              {t.guideSubtitle}
            </p>
            <div className="w-16 h-0.5 bg-brand-gold mx-auto mt-6"></div>
          </div>

          {/* Steps Timeline / Cards */}
          <div className={`grid grid-cols-1 ${forceMobile ? '' : 'lg:grid-cols-4'} gap-8 relative`}>
            
            {PURCHASE_STEPS.map((stepData, index) => (
              <motion.div
                key={stepData.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative bg-[#f8f9fa] rounded-none p-8 border border-slate-200 hover:border-brand-gold/40 hover:bg-white hover:shadow-lg transition-all duration-300"
              >
                {/* Step indicator tag */}
                <div className="absolute -top-4 left-6 bg-brand-navy text-white font-title font-bold text-xs tracking-widest px-4 py-1.5 rounded-none shadow-md">
                  0{stepData.step}
                </div>

                <div className="pt-4 space-y-4">
                  <h3 className="text-base font-display font-medium text-brand-navy tracking-tight leading-snug">
                    {stepData.title[language]}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 font-light leading-relaxed font-sans">
                    {stepData.description[language]}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Guidelines disclaimer box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 p-6 rounded-none bg-[#f8f9fa] border border-slate-200 text-center max-w-4xl mx-auto"
          >
            <p className="text-xs text-slate-400 leading-relaxed max-w-3xl mx-auto font-light">
              ⚠️ {t.guideNote}
            </p>
          </motion.div>
        </section>

      </div>
    </div>
  );
}
