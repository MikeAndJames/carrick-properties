/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PropertyCatalog from './components/PropertyCatalog';
import InvestmentGuide from './components/InvestmentGuide';
import ContactForm from './components/ContactForm';
import InquiryLog from './components/InquiryLog';
import { Language, Inquiry } from './types';
import { PROPERTIES, TRANSLATIONS } from './data';

export default function App() {
  const [language, setLanguage] = useState<Language>('vi');
  const [showAdmin, setShowAdmin] = useState<boolean>(false);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);

  // Iframe & Domain Forwarding states
  const [isFramed, setIsFramed] = useState<boolean>(false);
  const [forceMobile, setForceMobile] = useState<boolean>(false);

  // Load inquiries and detect framing environment on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('carrick_inquiries');
      if (stored) {
        setInquiries(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load inquiries from storage', e);
    }

    // Detect if inside an iframe
    const inIframe = window.self !== window.top;
    setIsFramed(inIframe);

    // Auto-enable mobile mode if inside an iframe on a mobile device
    const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    if (inIframe && isMobileDevice) {
      setForceMobile(true);
    }
  }, []);

  // Smooth scroll to CRM when it is opened
  useEffect(() => {
    if (showAdmin) {
      const timer = setTimeout(() => {
        const element = document.getElementById('admin-crm-panel');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [showAdmin]);

  // Save inquiries to LocalStorage when updated
  const saveInquiries = (updated: Inquiry[]) => {
    setInquiries(updated);
    try {
      localStorage.setItem('carrick_inquiries', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to persist inquiries', e);
    }
  };

  const handleBreakout = () => {
    // Escape GoDaddy iframe container directly to native responsive Cloud Run URL
    if (window.top) {
      window.top.location.href = window.location.href;
    }
  };

  const handleInquirySubmit = (newInquiryData: Omit<Inquiry, 'id' | 'createdAt' | 'status'>) => {
    const timestamp = new Date().toLocaleString(language === 'en' ? 'en-GB' : 'vi-VN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const newInquiry: Inquiry = {
      ...newInquiryData,
      id: 'L-' + Math.floor(100000 + Math.random() * 900000),
      createdAt: timestamp,
      status: 'new',
    };

    saveInquiries([newInquiry, ...inquiries]);
    
    // Auto-open CRM to show the user the lead being captured in real-time
    setShowAdmin(true);
  };

  const handleUpdateStatus = (id: string, status: Inquiry['status']) => {
    const updated = inquiries.map((item) => 
      item.id === id ? { ...item, status } : item
    );
    saveInquiries(updated);
  };

  const handleDeleteInquiry = (id: string) => {
    const updated = inquiries.filter((item) => item.id !== id);
    saveInquiries(updated);
  };

  const handleClearAll = () => {
    if (window.confirm(language === 'en' ? 'Are you sure you want to clear all inquiries?' : 'Bạn có chắc chắn muốn xóa toàn bộ lịch sử liên hệ?')) {
      saveInquiries([]);
    }
  };

  const handleSeedData = () => {
    const sampleLeads: Inquiry[] = [
      {
        id: 'L-783291',
        fullName: 'Nguyễn Minh Châu',
        email: 'chau.nguyen@vietcap.vn',
        phone: '0912 345 678',
        preferredLanguage: 'vi',
        preferredContact: 'zalo',
        propertyId: 'london-chelsea',
        propertyName: 'Căn Hộ Penthouse Chelsea Horizon',
        message: 'Tôi muốn mua căn hộ Chelsea này để cho con gái sang học thạc sĩ tại Imperial College London ở từ tháng 9 năm sau. Vui lòng gửi cho tôi tiến độ thanh toán chi tiết bằng dòng tiền VND, và tư vấn giúp tôi xem thủ tục chuyển khoản từ Ngân hàng Việt Nam sang Anh quốc có gặp khó khăn gì không.',
        createdAt: '27 Jun 2026, 09:30',
        status: 'new',
      },
      {
        id: 'L-482103',
        fullName: 'Dr. Tran Duc Long',
        email: 'long.tran@yhocthudo.org',
        phone: '+84 987 654 321',
        preferredLanguage: 'en',
        preferredContact: 'whatsapp',
        propertyId: 'manchester-mediacity',
        propertyName: 'The MediaCity Wharf Residence (Manchester)',
        message: 'Interested in a hands-off investment property in Manchester. I read that Manchester has a higher rental yield than London. Please send me full rental yields analysis and details of your property management partner who handles letting on-site.',
        createdAt: '26 Jun 2026, 14:15',
        status: 'contacted',
      },
      {
        id: 'L-291083',
        fullName: 'Phạm Thị Kim Yến',
        email: 'yen.pham@luxurydeco.com.vn',
        phone: '0903 112 233',
        preferredLanguage: 'vi',
        preferredContact: 'phone',
        message: 'Chào Carrick Properties, tôi hiện đang tìm hiểu để đa dạng hóa danh mục tài sản gia dịch sang Bảng Anh (GBP). Ngân sách dự kiến khoảng 15 tỷ đến 20 tỷ VND. Tôi muốn tìm một dự án có tính thanh khoản cao, ưu tiên khu vực có hạ tầng tàu cao tốc HS2 phát triển ở Birmingham. Tư vấn giúp tôi chính sách vay thế chấp dành cho người nước ngoài (Buy-to-let mortgage) tối đa được bao nhiêu %.',
        createdAt: '25 Jun 2026, 11:05',
        status: 'resolved',
      },
    ];

    saveInquiries(sampleLeads);
    setShowAdmin(true);
  };

  const t = TRANSLATIONS[language];

  return (
    <div className={`min-h-screen bg-[#f8f9fa] font-sans selection:bg-brand-gold selection:text-white ${forceMobile ? 'max-w-[480px] mx-auto shadow-2xl border-x border-slate-200 bg-white' : ''}`}>
      
      {/* Premium Viewport Portal Banner (Only rendered if loaded inside masking iframe) */}
      {isFramed && (
        <div className="bg-brand-navy-dark text-white border-b border-brand-gold/30 text-center py-2.5 px-4 text-[11px] font-sans flex flex-col md:flex-row items-center justify-between gap-2.5 z-50 relative">
          <div className="flex items-center space-x-2">
            <span className="w-1.5 h-1.5 bg-brand-gold rounded-full animate-ping"></span>
            <span className="font-light text-slate-300">
              {language === 'en'
                ? "Optimize your viewing experience on this device:"
                : "Tối ưu hóa giao diện hiển thị trên thiết bị này:"}
            </span>
          </div>
          <div className="flex items-center space-x-2 shrink-0">
            <button
              onClick={() => setForceMobile(!forceMobile)}
              className="bg-transparent hover:bg-brand-gold/10 text-brand-gold border border-brand-gold px-3 py-1 text-[9px] font-title font-bold tracking-widest uppercase transition duration-200 cursor-pointer"
            >
              {forceMobile 
                ? (language === 'en' ? '💻 SWITCH TO DESKTOP VIEW' : '💻 CHUYỂN SANG MÁY TÍNH')
                : (language === 'en' ? '📱 SWITCH TO MOBILE VIEW' : '📱 CHUYỂN SANG DI ĐỘNG')
              }
            </button>
            <button
              onClick={handleBreakout}
              className="bg-brand-gold hover:bg-brand-gold-dark text-slate-950 border border-brand-gold px-3 py-1 text-[9px] font-title font-bold tracking-widest uppercase transition duration-200 cursor-pointer"
              title={language === 'en' ? "Open the app in full native layout for perfect mobile scaling" : "Mở ứng dụng ở chế độ toàn màn hình để hiển thị di động hoàn hảo nhất"}
            >
              🚀 {language === 'en' ? 'FIX MOBILE VIEW (FULLSCREEN)' : 'SỬA LỖI DI ĐỘNG (TOÀN MÀN HÌNH)'} ↗
            </button>
          </div>
        </div>
      )}

      {/* Header component */}
      <Header 
        language={language} 
        setLanguage={setLanguage} 
        showAdmin={showAdmin} 
        setShowAdmin={setShowAdmin}
        inquiryCount={inquiries.filter(i => i.status === 'new').length}
        forceMobile={forceMobile}
      />

      <main>
        {/* Hero section */}
        <Hero language={language} forceMobile={forceMobile} />

        {/* Real-time CRM Leads Manager (toggled via Broker CRM in Header) */}
        {showAdmin && (
          <InquiryLog
            language={language}
            inquiries={inquiries}
            onUpdateStatus={handleUpdateStatus}
            onDeleteInquiry={handleDeleteInquiry}
            onSeedData={handleSeedData}
            onClearAll={handleClearAll}
          />
        )}

        {/* Curated Property Catalog */}
        <PropertyCatalog 
          language={language} 
          onInquirySubmit={handleInquirySubmit} 
          forceMobile={forceMobile}
        />

        {/* Investment Benefits & Purchase Steps */}
        <InvestmentGuide language={language} forceMobile={forceMobile} />

        {/* Contact/Consultation capturing form */}
        <ContactForm 
          language={language} 
          onInquirySubmit={handleInquirySubmit} 
          forceMobile={forceMobile}
        />
      </main>

      {/* Luxury Footer */}
      <footer className="bg-[#f8f9fa] text-slate-500 py-12 border-t border-slate-200 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex justify-center items-center space-x-2">
            <span className="text-sm font-display font-medium text-brand-navy tracking-wider">CARRICK</span>
            <span className="text-[10px] font-title font-medium tracking-widest text-brand-gold">PROPERTIES</span>
          </div>
          <p className="text-xs text-slate-400 font-light font-sans max-w-xl mx-auto leading-relaxed">
            © {new Date().getFullYear()} Carrick Properties Ltd. Registered in England & Wales. Carrick Properties specializes in premium UK residential properties for overseas private wealth. All investment values, yields, and growth rates are indicative forecasts based on independent research.
          </p>
        </div>
      </footer>

    </div>
  );
}
