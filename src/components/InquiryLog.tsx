/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, Check, RefreshCw, User, Mail, Phone, Calendar, MessageSquare, ShieldCheck } from 'lucide-react';
import { Inquiry, Language } from '../types';
import { TRANSLATIONS } from '../data';

interface InquiryLogProps {
  language: Language;
  inquiries: Inquiry[];
  onUpdateStatus: (id: string, status: Inquiry['status']) => void;
  onDeleteInquiry: (id: string) => void;
  onSeedData: () => void;
  onClearAll: () => void;
}

export default function InquiryLog({
  language,
  inquiries,
  onUpdateStatus,
  onDeleteInquiry,
  onSeedData,
  onClearAll,
}: InquiryLogProps) {
  const t = TRANSLATIONS[language];

  const getStatusBadge = (status: Inquiry['status']) => {
    switch (status) {
      case 'new':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-none text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
            {language === 'en' ? 'New Lead' : 'Yêu cầu mới'}
          </span>
        );
      case 'contacted':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-none text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
            {language === 'en' ? 'Contacted' : 'Đã liên hệ'}
          </span>
        );
      case 'resolved':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-none text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            {language === 'en' ? 'Resolved' : 'Đã hoàn thành'}
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div id="admin-crm-panel" className="bg-[#f8f9fa] border-y border-slate-200 py-16 text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* CRM Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-slate-200 pb-8 mb-8 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-brand-gold text-xs font-title font-bold uppercase tracking-widest mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>{t.adminTab}</span>
            </div>
            <h2 className="text-2xl font-display font-medium text-brand-navy">
              {t.adminView}
            </h2>
            <p className="text-xs text-slate-500 mt-1 max-w-xl font-sans">
              {t.adminIntro}
            </p>
          </div>

          <div className="flex items-center space-x-3 shrink-0">
            <button
              onClick={onSeedData}
              className="flex items-center space-x-1.5 px-4 py-2 text-xs font-bold font-title tracking-wider uppercase bg-white border border-slate-200 hover:border-brand-gold text-slate-700 hover:text-brand-navy rounded-none transition shadow-sm cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5 text-brand-gold" />
              <span>{language === 'en' ? 'Seed Test Leads' : 'Nạp dữ liệu mẫu'}</span>
            </button>
            
            {inquiries.length > 0 && (
              <button
                onClick={onClearAll}
                className="flex items-center space-x-1.5 px-4 py-2 text-xs font-bold font-title tracking-wider uppercase bg-red-50 border border-red-200 hover:bg-red-100 text-red-600 rounded-none transition cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{language === 'en' ? 'Clear All' : 'Xóa tất cả'}</span>
              </button>
            )}
          </div>
        </div>

        {/* CRM Leads List */}
        {inquiries.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-none border border-dashed border-slate-200">
            <MessageSquare className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <p className="text-slate-500 text-sm font-light font-sans max-w-md mx-auto">
              {t.adminEmpty}
            </p>
            <button
              onClick={onSeedData}
              className="mt-4 text-xs text-brand-navy hover:text-brand-gold hover:underline font-bold font-sans cursor-pointer"
            >
              👉 {language === 'en' ? 'Click here to populate realistic client records' : 'Bấm vào đây để tải dữ liệu khách hàng thử nghiệm'}
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <AnimatePresence initial={false}>
              {inquiries.map((inquiry) => (
                <motion.div
                  key={inquiry.id}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="bg-white rounded-none p-6 border border-slate-200 hover:border-brand-gold hover:shadow-md transition duration-200"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    
                    {/* User Profile Info */}
                    <div className="lg:col-span-3 space-y-3">
                      <div className="flex items-center space-x-2.5">
                        <div className="p-2 bg-slate-50 text-brand-gold border border-slate-200 rounded-none">
                          <User className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-base font-bold text-brand-navy leading-tight">
                            {inquiry.fullName}
                          </h4>
                          <span className="text-[10px] text-slate-400 font-mono">
                            ID: {inquiry.id}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1.5 text-xs text-slate-500 font-mono">
                        <div className="flex items-center">
                          <Mail className="w-3.5 h-3.5 mr-2 text-slate-400" />
                          <a href={`mailto:${inquiry.email}`} className="hover:text-brand-gold underline">
                            {inquiry.email}
                          </a>
                        </div>
                        <div className="flex items-center">
                          <Phone className="w-3.5 h-3.5 mr-2 text-slate-400" />
                          <span>{inquiry.phone}</span>
                        </div>
                        <div className="flex items-center gap-1.5 pt-1">
                          <span className="px-2 py-0.5 rounded-none bg-slate-50 border border-slate-200 text-[10px] text-slate-600 font-bold uppercase">
                            💬 {inquiry.preferredContact}
                          </span>
                          <span className="px-2 py-0.5 rounded-none bg-slate-50 border border-slate-200 text-[10px] text-slate-600 font-bold uppercase">
                            🌐 {inquiry.preferredLanguage.toUpperCase()}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Inquiry Message Details */}
                    <div className="lg:col-span-6 space-y-3 bg-slate-50 p-4 rounded-none border border-slate-200">
                      <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                        <span className="text-xs font-bold text-brand-navy">
                          🎯 {inquiry.propertyName || t.contactFormGeneral}
                        </span>
                        <div className="flex items-center text-[10px] text-slate-400">
                          <Calendar className="w-3.5 h-3.5 mr-1" />
                          <span>{inquiry.createdAt}</span>
                        </div>
                      </div>
                      <p className="text-sm text-slate-600 font-light font-sans leading-relaxed whitespace-pre-line">
                        "{inquiry.message}"
                      </p>
                    </div>

                    {/* Action Controls */}
                    <div className="lg:col-span-3 flex flex-row lg:flex-col justify-end items-center lg:items-stretch gap-2 lg:h-full lg:justify-center">
                      <div className="hidden lg:block text-right mb-1">
                        {getStatusBadge(inquiry.status)}
                      </div>

                      {/* Status changes buttons */}
                      <div className="flex items-center gap-1">
                        {inquiry.status !== 'contacted' && inquiry.status !== 'resolved' && (
                          <button
                            onClick={() => onUpdateStatus(inquiry.id, 'contacted')}
                            className="flex-grow flex items-center justify-center space-x-1 py-2 px-3 bg-white hover:bg-amber-50 hover:text-amber-700 border border-slate-200 rounded-none text-xs font-semibold text-slate-600 transition cursor-pointer"
                            title={language === 'en' ? 'Mark Contacted' : 'Đánh dấu đã liên hệ'}
                          >
                            <span>📞</span>
                            <span className="hidden sm:inline">{language === 'en' ? 'Contact' : 'Liên hệ'}</span>
                          </button>
                        )}
                        {inquiry.status !== 'resolved' && (
                          <button
                            onClick={() => onUpdateStatus(inquiry.id, 'resolved')}
                            className="flex-grow flex items-center justify-center space-x-1 py-2 px-3 bg-white hover:bg-emerald-50 hover:text-emerald-700 border border-slate-200 rounded-none text-xs font-semibold text-slate-600 transition cursor-pointer"
                            title={language === 'en' ? 'Resolve Inquiry' : 'Đánh dấu hoàn thành'}
                          >
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="hidden sm:inline">{language === 'en' ? 'Resolve' : 'Xử lý'}</span>
                          </button>
                        )}
                      </div>

                      <button
                        onClick={() => onDeleteInquiry(inquiry.id)}
                        className="py-2 px-3 bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 rounded-none text-xs font-semibold transition flex items-center justify-center space-x-1 cursor-pointer"
                        title={language === 'en' ? 'Delete Lead' : 'Xóa thông tin'}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">{language === 'en' ? 'Delete' : 'Xóa'}</span>
                      </button>
                    </div>

                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

      </div>
    </div>
  );
}
