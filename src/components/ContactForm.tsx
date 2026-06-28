/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, Clock, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Language, Inquiry } from '../types';
import { TRANSLATIONS, PROPERTIES } from '../data';

interface ContactFormProps {
  language: Language;
  onInquirySubmit: (inquiry: Omit<Inquiry, 'id' | 'createdAt' | 'status'>) => void;
  forceMobile?: boolean;
}

export default function ContactForm({ language, onInquirySubmit, forceMobile }: ContactFormProps) {
  const t = TRANSLATIONS[language];

  // Form fields state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [prefContact, setPrefContact] = useState<'zalo' | 'whatsapp' | 'email' | 'phone'>('zalo');
  const [prefLanguage, setPrefLanguage] = useState<Language>(language);
  const [interestProperty, setInterestProperty] = useState<string>('general');
  const [message, setMessage] = useState('');

  // UI state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName || !email || !phone) {
      alert(t.contactFormError);
      return;
    }

    setIsSubmitting(true);

    // Simulate API network response for real feel
    setTimeout(() => {
      const selectedProp = PROPERTIES.find(p => p.id === interestProperty);
      
      onInquirySubmit({
        fullName,
        email,
        phone,
        preferredLanguage: prefLanguage,
        preferredContact: prefContact,
        propertyId: interestProperty === 'general' ? undefined : interestProperty,
        propertyName: interestProperty === 'general' ? t.contactFormGeneral : selectedProp?.title[language],
        message: message || (language === 'en' ? 'General investment consultation request.' : 'Yêu cầu tư vấn đầu tư bất động sản chung.'),
      });

      setIsSubmitting(false);
      setIsSuccess(true);

      // Reset form fields
      setFullName('');
      setEmail('');
      setPhone('');
      setMessage('');
    }, 800);
  };

  return (
    <section id="contact" className="py-24 bg-brand-navy text-white border-t border-brand-navy-dark scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid grid-cols-1 ${forceMobile ? '' : 'lg:grid-cols-12'} gap-16 items-center`}>
          
          {/* Left Column: Direct Office Contact Details */}
          <div className={`${forceMobile ? '' : 'lg:col-span-5'} space-y-8`}>
            <div>
              <span className="text-xs font-title font-bold tracking-widest text-brand-gold uppercase">
                {language === 'en' ? 'Exclusive Lead Office' : 'Văn Phòng Đại Diện Quý Tộc'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-medium text-white mt-3 leading-tight">
                {t.contactTitle}
              </h2>
              <p className="text-slate-200 font-light font-sans text-sm sm:text-base leading-relaxed mt-4">
                {t.contactSubtitle}
              </p>
            </div>

            <div className="space-y-6 pt-6 border-t border-brand-navy-light/40">
              
              {/* Phone contact */}
              <div className="flex items-start">
                <div className="p-3 bg-brand-navy-dark text-brand-gold border border-brand-navy-light/30 rounded-none mr-4">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs text-brand-gold-light uppercase tracking-widest font-bold">
                    {language === 'en' ? 'Senior Investor Hotline' : 'Hotline Chuyên Viên Cấp Cao'}
                  </h4>
                  <p className="text-base font-bold text-white mt-0.5 font-mono">
                    +44 (0) 20 7946 0192 <span className="text-slate-300 text-xs font-light font-sans">(UK)</span>
                  </p>
                  <p className="text-base font-bold text-white font-mono">
                    +84 (0) 90 123 4567 <span className="text-slate-300 text-xs font-light font-sans">(VN/Zalo)</span>
                  </p>
                </div>
              </div>

              {/* Email contact */}
              <div className="flex items-start">
                <div className="p-3 bg-brand-navy-dark text-brand-gold border border-brand-navy-light/30 rounded-none mr-4">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs text-brand-gold-light uppercase tracking-widest font-bold">
                    {language === 'en' ? 'Private Placement Desk' : 'Email Nhận Yêu Cầu Riêng'}
                  </h4>
                  <p className="text-base font-bold text-white hover:text-brand-gold-light transition cursor-pointer mt-0.5 font-mono">
                    private.desk@carrickproperties.co.uk
                  </p>
                </div>
              </div>

              {/* Business hours */}
              <div className="flex items-start">
                <div className="p-3 bg-brand-navy-dark text-brand-gold border border-brand-navy-light/30 rounded-none mr-4">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs text-brand-gold-light uppercase tracking-widest font-bold">
                    {language === 'en' ? 'Response Guarantee' : 'Cam Kết Phản Hồi'}
                  </h4>
                  <p className="text-sm text-slate-200 font-light font-sans mt-0.5 leading-relaxed">
                    {language === 'en'
                      ? 'Inquiries are assigned to senior advisors and responded to within 1-2 hours.'
                      : 'Yêu cầu được phân phối ngay cho quản lý cấp cao và cam kết phản hồi trong 1-2 giờ.'}
                  </p>
                </div>
              </div>

            </div>

            {/* Compliance seal */}
            <div className="p-4 rounded-none bg-brand-navy-dark/60 border border-brand-navy-light/40 flex items-center space-x-3 max-w-sm">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <p className="text-[11px] text-slate-300 leading-normal font-sans">
                {language === 'en' 
                  ? 'Your data is secured under the UK Data Protection Act & GDPR. Completely private.' 
                  : 'Dữ liệu của quý khách được bảo mật tuyệt đối theo Đạo luật Bảo vệ Dữ liệu Vương quốc Anh.'}
              </p>
            </div>
          </div>

          {/* Right Column: Lead Form Card */}
          <div className={`${forceMobile ? '' : 'lg:col-span-7'}`}>
            <div className={`bg-white rounded-none ${forceMobile ? 'p-4' : 'p-6 sm:p-10'} border border-slate-200 shadow-2xl relative overflow-hidden text-slate-800`}>
              <div className="absolute top-0 left-0 w-full h-1 bg-brand-gold"></div>

              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="text-center py-8 space-y-6"
                  >
                    <div className="mx-auto w-16 h-16 bg-emerald-50 border border-emerald-500 text-emerald-600 flex items-center justify-center rounded-none shadow-sm">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-2xl font-display font-medium text-brand-navy">
                        {language === 'en' ? 'Inquiry Logged' : 'Gửi Thông Tin Thành Công'}
                      </h3>
                      <p className="text-sm text-slate-500 max-w-md mx-auto leading-relaxed font-sans">
                        {t.contactFormSuccess}
                      </p>
                    </div>
                    <button
                      onClick={() => setIsSuccess(false)}
                      className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-xs font-title font-bold tracking-widest uppercase text-slate-700 rounded-none transition-all duration-300 border border-slate-200"
                    >
                      {language === 'en' ? 'Send Another Inquiry' : 'Gửi Thêm Yêu Cầu Khác'}
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    
                    {/* Name input */}
                    <div>
                      <label className="block text-xs font-title font-bold uppercase tracking-wider text-brand-navy mb-2">
                        {t.contactFormName} *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 focus:border-brand-gold rounded-none px-4 py-3 text-sm text-slate-800 outline-none transition duration-200"
                        placeholder={language === 'en' ? 'Tran Hoang Nam' : 'Trần Hoàng Nam'}
                      />
                    </div>

                    {/* Email and Phone Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-title font-bold uppercase tracking-wider text-brand-navy mb-2">
                          {t.contactFormEmail} *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 focus:border-brand-gold rounded-none px-4 py-3 text-sm text-slate-800 outline-none transition duration-200"
                          placeholder="nam.tran@investor.vn"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-title font-bold uppercase tracking-wider text-brand-navy mb-2">
                          {t.contactFormPhone} *
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 focus:border-brand-gold rounded-none px-4 py-3 text-sm text-slate-800 outline-none transition duration-200"
                          placeholder={language === 'en' ? '+84 90 987 6543' : '090 987 6543'}
                        />
                      </div>
                    </div>

                    {/* Preferences Selection Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      
                      {/* Language Pref */}
                      <div>
                        <label className="block text-xs font-title font-bold uppercase tracking-wider text-brand-navy mb-2">
                          {t.contactFormPrefLanguage}
                        </label>
                        <select
                          value={prefLanguage}
                          onChange={(e) => setPrefLanguage(e.target.value as Language)}
                          className="w-full bg-slate-50 border border-slate-200 focus:border-brand-gold rounded-none px-4 py-3 text-sm text-slate-800 outline-none transition cursor-pointer"
                        >
                          <option value="vi">Tiếng Việt</option>
                          <option value="en">English</option>
                        </select>
                      </div>

                      {/* Property selection */}
                      <div>
                        <label className="block text-xs font-title font-bold uppercase tracking-wider text-brand-navy mb-2">
                          {t.contactFormInterest}
                        </label>
                        <select
                          value={interestProperty}
                          onChange={(e) => setInterestProperty(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 focus:border-brand-gold rounded-none px-4 py-3 text-sm text-slate-800 outline-none transition cursor-pointer"
                        >
                          <option value="general">{t.contactFormGeneral}</option>
                          {PROPERTIES.map(p => (
                            <option key={p.id} value={p.id}>
                              {p.title[language]} ({p.city})
                            </option>
                          ))}
                        </select>
                      </div>

                    </div>

                    {/* Preferred Contact App Channels */}
                    <div>
                      <label className="block text-xs font-title font-bold uppercase tracking-wider text-brand-navy mb-2">
                        {t.contactFormPrefContact}
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {(['zalo', 'whatsapp', 'email', 'phone'] as const).map((channel) => (
                          <button
                            key={channel}
                            type="button"
                            onClick={() => setPrefContact(channel)}
                            className={`py-3 px-2 rounded-none text-xs font-bold tracking-wider uppercase border transition-all ${
                              prefContact === channel
                                ? 'bg-brand-navy text-white border-brand-navy'
                                : 'bg-slate-50 text-slate-500 border-slate-200 hover:text-slate-700'
                            }`}
                          >
                            {channel === 'zalo' ? t.zalo : channel === 'whatsapp' ? t.whatsapp : channel === 'email' ? t.email : t.phone}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Detailed inquiry box */}
                    <div>
                      <label className="block text-xs font-title font-bold uppercase tracking-wider text-brand-navy mb-2">
                        {t.contactFormMessage}
                      </label>
                      <textarea
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 focus:border-brand-gold rounded-none px-4 py-3 text-sm text-slate-800 outline-none resize-none transition duration-200"
                        placeholder={language === 'en' ? 'Describe your investment timeline, goals, or mortgage requirements...' : 'Mô tả khoảng thời gian dự kiến đầu tư, mục tiêu hoặc nhu cầu vay vốn ngân hàng...'}
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-brand-navy hover:bg-brand-gold text-white font-title font-bold text-xs tracking-widest uppercase rounded-none transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none shadow-md"
                    >
                      {isSubmitting ? t.contactFormSubmitting : t.contactFormSubmit}
                    </button>

                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
