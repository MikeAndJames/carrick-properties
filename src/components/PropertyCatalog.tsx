/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, Bed, Bath, Maximize, TrendingUp, Calendar, 
  X, CheckCircle2, ChevronRight, Phone, MessageSquare, Mail 
} from 'lucide-react';
import { Property, Language, Inquiry } from '../types';
import { PROPERTIES, TRANSLATIONS, formatCurrency } from '../data';

interface PropertyCatalogProps {
  language: Language;
  onInquirySubmit: (inquiry: Omit<Inquiry, 'id' | 'createdAt' | 'status'>) => void;
  forceMobile?: boolean;
}

export default function PropertyCatalog({ language, onInquirySubmit, forceMobile }: PropertyCatalogProps) {
  const t = TRANSLATIONS[language];
  
  // Filtering States
  const [selectedCity, setSelectedCity] = useState<'All' | 'London' | 'Manchester' | 'Birmingham' | 'Newcastle'>('All');
  const [selectedStatus, setSelectedStatus] = useState<'All' | 'Completed' | 'Off-plan'>('All');
  const [maxPrice, setMaxPrice] = useState<number>(1000000);
  const [minYield, setMinYield] = useState<number>(4.0);

  // Selected Property for detailed modal
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  // Mini-form state inside modal
  const [modalName, setModalName] = useState('');
  const [modalEmail, setModalEmail] = useState('');
  const [modalPhone, setModalPhone] = useState('');
  const [modalContact, setModalContact] = useState<'zalo' | 'whatsapp' | 'email' | 'phone'>('zalo');
  const [modalMessage, setModalMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleResetFilters = () => {
    setSelectedCity('All');
    setSelectedStatus('All');
    setMaxPrice(1000000);
    setMinYield(4.0);
  };

  const filteredProperties = PROPERTIES.filter((property) => {
    const matchCity = selectedCity === 'All' || property.city === selectedCity;
    const matchStatus = selectedStatus === 'All' || property.status === selectedStatus;
    const matchPrice = property.priceGBP <= maxPrice;
    const matchYield = property.estYield >= minYield;
    return matchCity && matchStatus && matchPrice && matchYield;
  });

  const handleOpenModal = (property: Property) => {
    setSelectedProperty(property);
    setFormSubmitted(false);
    setModalMessage(
      language === 'en' 
        ? `I am interested in investing in ${property.title.en}. Please send me the brochure, payment plan, and financial projections.`
        : `Tôi muốn nhận thông tin đầu tư dự án ${property.title.vi}. Vui lòng gửi cho tôi bộ tài liệu dự án, tiến độ thanh toán và bảng tính dòng tiền.`
    );
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalName || !modalEmail || !modalPhone) {
      alert(t.contactFormError);
      return;
    }

    if (selectedProperty) {
      onInquirySubmit({
        fullName: modalName,
        email: modalEmail,
        phone: modalPhone,
        preferredLanguage: language,
        preferredContact: modalContact,
        propertyId: selectedProperty.id,
        propertyName: selectedProperty.title[language],
        message: modalMessage,
      });
      setFormSubmitted(true);
      // Reset details fields but keep contact details for ease of testing
    }
  };

  return (
    <section id="properties" className="py-24 bg-[#f8f9fa] text-slate-800 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-display font-medium text-brand-navy mb-4">
            {t.filterTitle}
          </h2>
          <p className="text-slate-500 font-light font-sans">
            {t.filterSubtitle}
          </p>
          <div className="w-16 h-0.5 bg-brand-gold mx-auto mt-6"></div>
        </div>

        {/* Filter Controls Panel */}
        <div className="bg-white rounded-none p-6 sm:p-8 border border-slate-200 mb-12 shadow-sm">
          <div className={`grid grid-cols-1 ${forceMobile ? '' : 'md:grid-cols-2 lg:grid-cols-4'} gap-6`}>
            
            {/* City Selection */}
            <div>
              <label className="block text-xs font-title font-bold tracking-wider text-brand-navy uppercase mb-3">
                {language === 'en' ? 'Select City' : 'Chọn Thành Phố'}
              </label>
              <div className="flex flex-wrap gap-2">
                {(['All', 'London', 'Manchester', 'Birmingham', 'Newcastle'] as const).map((city) => (
                  <button
                    key={city}
                    onClick={() => setSelectedCity(city)}
                    className={`px-4 py-2 rounded-none text-xs font-bold tracking-wide border transition-all ${
                      selectedCity === city
                        ? 'bg-brand-navy text-white border-brand-navy'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-brand-gold hover:text-brand-navy'
                    }`}
                  >
                    {city === 'All' ? t.allCities : city}
                  </button>
                ))}
              </div>
            </div>

            {/* Project Status Selection */}
            <div>
              <label className="block text-xs font-title font-bold tracking-wider text-brand-navy uppercase mb-3">
                {language === 'en' ? 'Project Status' : 'Trạng Thái Dự Án'}
              </label>
              <div className="flex flex-wrap gap-2">
                {(['All', 'Completed', 'Off-plan'] as const).map((status) => (
                  <button
                    key={status}
                    onClick={() => setSelectedStatus(status)}
                    className={`px-4 py-2 rounded-none text-xs font-bold tracking-wide border transition-all ${
                      selectedStatus === status
                        ? 'bg-brand-navy text-white border-brand-navy'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-brand-gold hover:text-brand-navy'
                    }`}
                  >
                    {status === 'All' ? t.allStatuses : status === 'Completed' ? (language === 'en' ? 'Completed' : 'Hoàn thành') : (language === 'en' ? 'Off-Plan' : 'Dự án')}
                  </button>
                ))}
              </div>
            </div>

            {/* Budget Range Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-title font-bold tracking-wider text-brand-navy uppercase">
                  {t.filterPriceLabel}
                </label>
                <span className="text-xs font-mono font-bold text-slate-700">
                  {formatCurrency(maxPrice, language)}
                </span>
              </div>
              <input
                type="range"
                min="200000"
                max="1000000"
                step="25000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-brand-navy cursor-pointer h-1.5 bg-slate-100 rounded-none"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-2 font-mono">
                <span>£200k</span>
                <span>£600k</span>
                <span>£1M+</span>
              </div>
            </div>

            {/* Yield Range Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-title font-bold tracking-wider text-brand-navy uppercase">
                  {t.filterYieldLabel}
                </label>
                <span className="text-xs font-mono font-bold text-brand-gold">
                  {minYield.toFixed(1)}%
                </span>
              </div>
              <input
                type="range"
                min="4.0"
                max="7.0"
                step="0.1"
                value={minYield}
                onChange={(e) => setMinYield(Number(e.target.value))}
                className="w-full accent-brand-navy cursor-pointer h-1.5 bg-slate-100 rounded-none"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-2 font-mono">
                <span>4.0%</span>
                <span>5.5%</span>
                <span>7.0%</span>
              </div>
            </div>

          </div>

          <div className="mt-6 pt-6 border-t border-slate-100 flex justify-end">
            <button
              onClick={handleResetFilters}
              className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-brand-navy hover:underline transition"
            >
              {t.resetFilters}
            </button>
          </div>
        </div>

        {/* Property Grid */}
        {filteredProperties.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-none border border-slate-200">
            <p className="text-slate-500 font-light text-lg">
              {language === 'en' 
                ? 'No investment opportunities match your search parameters. Try widening your price or yield constraints.' 
                : 'Không tìm thấy bất động sản nào khớp với bộ lọc của bạn. Hãy thử mở rộng tầm giá hoặc hạ mức lợi suất mong muốn.'}
            </p>
            <button
              onClick={handleResetFilters}
              className="mt-6 px-6 py-3 bg-brand-navy hover:bg-brand-navy-light text-white font-semibold rounded-none text-sm transition"
            >
              {t.resetFilters}
            </button>
          </div>
        ) : (
          <div className={`grid grid-cols-1 ${forceMobile ? '' : 'md:grid-cols-2 lg:grid-cols-3'} gap-8`}>
            {filteredProperties.map((property) => (
              <motion.div
                key={property.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="group bg-white rounded-none overflow-hidden border border-slate-200 hover:border-brand-gold/60 hover:shadow-xl transition-all duration-300 flex flex-col h-full"
              >
                {/* Property Image & Status Tag */}
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title[language]}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    <span className={`px-3 py-1.5 text-[10px] font-title font-bold tracking-wider uppercase text-white rounded-none shadow-sm ${
                      property.status === 'Completed' ? 'bg-emerald-600' : 'bg-amber-600'
                    }`}>
                      {property.status === 'Completed' ? t.completed.split(' / ')[0] : t.offPlan.split(' / ')[0]}
                    </span>
                  </div>

                  <div className="absolute top-4 right-4 bg-brand-navy/95 px-3 py-1.5 border border-brand-gold/30 text-right rounded-none">
                    <span className="block text-[8px] text-brand-gold-light uppercase tracking-widest">
                      {t.propertyYield}
                    </span>
                    <span className="text-xs font-bold text-white font-mono">
                      {property.estYield}% Net
                    </span>
                  </div>
                </div>

                {/* Property Details Body */}
                <div className="p-6 flex-grow flex flex-col justify-between bg-white text-slate-800">
                  <div>
                    <div className="flex items-center text-xs text-brand-gold font-bold tracking-wide mb-2">
                      <MapPin className="w-3.5 h-3.5 mr-1" />
                      <span>{property.city} • {property.address[language]}</span>
                    </div>

                    <h3 className="text-lg font-display font-medium text-brand-navy group-hover:text-brand-gold transition-colors duration-200 line-clamp-1 mb-2">
                      {property.title[language]}
                    </h3>

                    <p className="text-sm text-slate-500 font-light line-clamp-3 mb-6 font-sans">
                      {property.description[language]}
                    </p>

                    {/* Numeric Specifications */}
                    <div className="grid grid-cols-3 gap-3 p-3 bg-slate-50 border border-slate-100 rounded-none mb-6 text-center">
                      <div>
                        <span className="block text-[9px] text-slate-400 uppercase tracking-wider font-bold">
                          {t.propertyBeds}
                        </span>
                        <div className="flex items-center justify-center space-x-1 mt-1 text-slate-700">
                          <Bed className="w-3.5 h-3.5 text-slate-400" />
                          <span className="text-xs font-bold font-mono">{property.bedrooms}</span>
                        </div>
                      </div>
                      <div>
                        <span className="block text-[9px] text-slate-400 uppercase tracking-wider font-bold">
                          {t.propertyBaths}
                        </span>
                        <div className="flex items-center justify-center space-x-1 mt-1 text-slate-700">
                          <Bath className="w-3.5 h-3.5 text-slate-400" />
                          <span className="text-xs font-bold font-mono">{property.bathrooms}</span>
                        </div>
                      </div>
                      <div>
                        <span className="block text-[9px] text-slate-400 uppercase tracking-wider font-bold">
                          {t.propertySize}
                        </span>
                        <div className="flex items-center justify-center space-x-1 mt-1 text-slate-700">
                          <Maximize className="w-3.5 h-3.5 text-slate-400" />
                          <span className="text-xs font-bold font-mono">{property.sizeSqm}m²</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Pricing and Action CTA */}
                  <div>
                    <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
                      <div>
                        <span className="block text-[9px] text-slate-400 uppercase tracking-wider">
                          {language === 'en' ? 'Investment Value' : 'Giá Trị Đầu Tư'}
                        </span>
                        <span className="text-base font-bold text-brand-navy font-mono">
                          {formatCurrency(property.priceGBP, language)}
                        </span>
                      </div>

                      <button
                        onClick={() => handleOpenModal(property)}
                        className="p-2.5 bg-brand-navy text-white hover:bg-brand-gold hover:text-white transition-all duration-300 rounded-none border border-brand-navy"
                        title={t.requestDetails}
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                </div>
              </motion.div>
            ))}
          </div>
        )}

      </div>

      {/* Property Details Modal */}
      <AnimatePresence>
        {selectedProperty && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            
            {/* Dark glass backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProperty(null)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
            ></motion.div>

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className={`relative w-full max-w-5xl bg-white border border-slate-200 rounded-none overflow-hidden shadow-2xl z-10 flex flex-col ${forceMobile ? '' : 'md:flex-row'} max-h-[90vh]`}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProperty(null)}
                className="absolute top-4 right-4 z-20 p-2.5 rounded-none bg-white border border-slate-200 hover:border-brand-gold text-slate-500 hover:text-brand-navy transition shadow-sm"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Column: Media & Core Highlights */}
              <div className={`w-full ${forceMobile ? 'max-h-[40vh]' : 'md:w-1/2 md:max-h-[90vh]'} overflow-y-auto bg-[#f8f9fa] text-slate-800`}>
                <div className={`relative aspect-video ${forceMobile ? '' : 'md:aspect-[4/3]'} w-full`}>
                  <img
                    src={selectedProperty.image}
                    alt={selectedProperty.title[language]}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#f8f9fa] via-transparent to-transparent"></div>
                  
                  {/* Floating pricing on top of image inside modal */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="block text-xs font-title font-bold text-brand-gold tracking-widest uppercase mb-1">
                      {selectedProperty.city} • {selectedProperty.address[language]}
                    </span>
                    <h3 className="text-2xl font-display font-medium text-brand-navy">
                      {selectedProperty.title[language]}
                    </h3>
                  </div>
                </div>

                <div className="p-6 md:p-8 space-y-6">
                  {/* Highlights Bullet List */}
                  <div>
                    <h4 className="text-xs font-title font-bold tracking-widest text-brand-navy uppercase mb-4 border-b border-slate-200 pb-2">
                      {language === 'en' ? 'Investment Highlights' : 'Điểm Nhấn Đầu Tư Vàng'}
                    </h4>
                    <ul className="space-y-3">
                      {selectedProperty.highlights[language].map((high, index) => (
                        <li key={index} className="flex items-start text-sm text-slate-600">
                          <CheckCircle2 className="w-4 h-4 text-brand-gold mr-2.5 mt-0.5 shrink-0" />
                          <span className="font-sans font-light">{high}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Core description text */}
                  <div>
                    <h4 className="text-xs font-title font-bold tracking-widest text-brand-navy uppercase mb-3 border-b border-slate-200 pb-2">
                      {language === 'en' ? 'Project Description' : 'Mô Tả Dự Án'}
                    </h4>
                    <p className="text-sm text-slate-500 font-light leading-relaxed font-sans">
                      {selectedProperty.description[language]}
                    </p>
                  </div>

                  {/* Specifications Grid */}
                  <div className="grid grid-cols-2 gap-4 border-t border-slate-200 pt-6">
                    <div className="flex items-center space-x-3 text-slate-700">
                      <Calendar className="w-5 h-5 text-brand-gold" />
                      <div>
                        <span className="block text-[10px] text-slate-400 uppercase tracking-wider font-bold">
                          {t.propertyCompletion}
                        </span>
                        <span className="text-xs font-bold text-brand-navy">
                          {selectedProperty.completionDate[language]}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 text-slate-700">
                      <TrendingUp className="w-5 h-5 text-brand-gold" />
                      <div>
                        <span className="block text-[10px] text-slate-400 uppercase tracking-wider font-bold">
                          {t.propertyYield}
                        </span>
                        <span className="text-xs font-bold text-brand-navy">
                          {selectedProperty.estYield}% Net Yield
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Mini Lead Capture Form */}
              <div className={`w-full ${forceMobile ? 'max-h-[50vh] border-t border-slate-200' : 'md:w-1/2 md:max-h-[90vh] md:border-l border-t md:border-t-0'} p-6 md:p-8 overflow-y-auto bg-white border-slate-200 flex flex-col justify-center`}>
                
                {formSubmitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center space-y-4"
                  >
                    <div className="mx-auto w-16 h-16 bg-emerald-50 border border-emerald-500 text-emerald-600 flex items-center justify-center rounded-none">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h4 className="text-xl font-display font-medium text-brand-navy">
                      {language === 'en' ? 'Inquiry Submitted' : 'Đã Gửi Yêu Cầu'}
                    </h4>
                    <p className="text-sm text-slate-500 max-w-sm mx-auto leading-relaxed font-sans">
                      {t.contactFormSuccess}
                    </p>
                    <button
                      onClick={() => setSelectedProperty(null)}
                      className="mt-6 px-6 py-2.5 bg-brand-navy hover:bg-brand-gold text-white font-bold font-title text-xs tracking-wider uppercase rounded-none transition"
                    >
                      {t.close}
                    </button>
                  </motion.div>
                ) : (
                  <div>
                    <h4 className="text-xl font-display font-medium text-brand-navy mb-2">
                      {t.requestDetails}
                    </h4>
                    <p className="text-xs text-slate-400 font-light mb-6 font-sans">
                      {language === 'en'
                        ? 'Fill out your coordinates below. Our bilingual team will coordinate the full brochure pack instantly via your preferred channel.'
                        : 'Vui lòng cung cấp thông tin liên hệ. Chuyên viên song ngữ của chúng tôi sẽ chuyển tài liệu đầy đủ qua kênh liên lạc ưu tiên.'}
                    </p>

                    <form onSubmit={handleModalSubmit} className="space-y-4 text-slate-800">
                      
                      {/* Name input */}
                      <div>
                        <label className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">
                          {t.contactFormName} *
                        </label>
                        <input
                          type="text"
                          required
                          value={modalName}
                          onChange={(e) => setModalName(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 focus:border-brand-gold rounded-none px-4 py-2.5 text-sm text-slate-800 outline-none transition"
                          placeholder={language === 'en' ? 'Nguyen Van A' : 'Nguyễn Văn A'}
                        />
                      </div>

                      {/* Email and Phone Grid */}
                      <div className={`grid grid-cols-1 ${forceMobile ? '' : 'sm:grid-cols-2'} gap-4`}>
                        <div>
                          <label className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">
                            {t.contactFormEmail} *
                          </label>
                          <input
                            type="email"
                            required
                            value={modalEmail}
                            onChange={(e) => setModalEmail(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 focus:border-brand-gold rounded-none px-4 py-2.5 text-sm text-slate-800 outline-none transition"
                            placeholder="name@domain.com"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">
                            {t.contactFormPhone} *
                          </label>
                          <input
                            type="tel"
                            required
                            value={modalPhone}
                            onChange={(e) => setModalPhone(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 focus:border-brand-gold rounded-none px-4 py-2.5 text-sm text-slate-800 outline-none transition"
                            placeholder={language === 'en' ? '+84 901 234 567' : '0901 234 567'}
                          />
                        </div>
                      </div>

                      {/* Contact Channels Selector */}
                      <div>
                        <label className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">
                          {t.contactFormPrefContact}
                        </label>
                        <div className="grid grid-cols-4 gap-2">
                          {(['zalo', 'whatsapp', 'email', 'phone'] as const).map((channel) => (
                            <button
                              key={channel}
                              type="button"
                              onClick={() => setModalContact(channel)}
                              className={`py-2 rounded-none text-[10px] font-bold tracking-wider uppercase border transition-all ${
                                modalContact === channel
                                  ? 'bg-brand-navy text-white border-brand-navy'
                                  : 'bg-slate-50 text-slate-500 border-slate-200 hover:text-slate-700'
                              }`}
                            >
                              {channel === 'zalo' ? t.zalo : channel === 'whatsapp' ? t.whatsapp : channel === 'email' ? t.email : t.phone}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Message details */}
                      <div>
                        <label className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">
                          {t.contactFormMessage}
                        </label>
                        <textarea
                          rows={3}
                          value={modalMessage}
                          onChange={(e) => setModalMessage(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 focus:border-brand-gold rounded-none px-4 py-2 text-sm text-slate-800 outline-none resize-none transition"
                        />
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        className="w-full mt-2 py-3 bg-brand-navy hover:bg-brand-gold text-white font-title font-bold text-xs tracking-wider uppercase rounded-none transition-all duration-200 shadow-md"
                      >
                        {t.contactFormSubmit}
                      </button>

                    </form>
                  </div>
                )}

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
