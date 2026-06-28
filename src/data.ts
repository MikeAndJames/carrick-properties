/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Property, InvestmentBenefit, GuideStep } from './types';

import heroImg from './assets/images/uk_investment_hero_1782579200411.jpg';
import londonImg from './assets/images/london_penthouse_1782579216104.jpg';
import manchesterImg from './assets/images/manchester_residence_1782579233114.jpg';
import birminghamImg from './assets/images/birmingham_townhouse_1782579246927.jpg';
import newcastleImg from './assets/images/newcastle_quayside_1782581676446.jpg';

export const GBP_TO_VND_RATE = 32500; // 1 GBP = 32,500 VND (approx)

export function formatCurrency(gbp: number, lang: 'en' | 'vi'): string {
  const formattedGbp = new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    maximumFractionDigits: 0,
  }).format(gbp);

  const vndBillions = (gbp * GBP_TO_VND_RATE) / 1000000000;
  const formattedVnd = lang === 'en' 
    ? `~${vndBillions.toFixed(1)}B VND` 
    : `~${vndBillions.toFixed(1)} tỷ VND`;

  return `${formattedGbp} (${formattedVnd})`;
}

export const HERO_IMAGE = heroImg;

export const PROPERTIES: Property[] = [
  {
    id: 'london-chelsea',
    title: {
      en: 'The Chelsea Horizon Penthouse',
      vi: 'Căn Hộ Penthouse Chelsea Horizon',
    },
    city: 'London',
    address: {
      en: 'Chelsea Waterside, London SW10',
      vi: 'Khu bờ sông Chelsea, London SW10',
    },
    priceGBP: 950000,
    estYield: 4.8,
    bedrooms: 2,
    bathrooms: 2,
    sizeSqm: 88,
    sizeSqft: 947,
    status: 'Completed',
    completionDate: {
      en: 'Ready to Move In',
      vi: 'Sẵn sàng bàn giao',
    },
    description: {
      en: 'An exquisite 2-bedroom luxury penthouse overlooking the River Thames in the prestigious Royal Borough of Kensington and Chelsea. Featuring a private terrace, concierge service, and premium bespoke finishes. Excellent choice for elite lifestyle and long-term capital preservation.',
      vi: 'Căn hộ penthouse 2 phòng ngủ tinh tế, tầm nhìn hướng ra Sông Thames tại Quận Kensington và Chelsea hoàng gia danh giá. Sở hữu ban công riêng, dịch vụ lễ tân 24/7 và nội thất cao cấp được thiết kế riêng. Lựa chọn hoàn hảo cho lối sống thượng lưu và bảo toàn dòng vốn dài hạn.',
    },
    highlights: {
      en: [
        'Direct River Thames and city views',
        '3-minute walk to Imperial Wharf station',
        'Private terrace and residents-only spa',
        'Close to world-renowned universities (ICL, KCL)',
      ],
      vi: [
        'Tầm nhìn trực diện Sông Thames và toàn cảnh thành phố',
        'Cách ga Imperial Wharf chỉ 3 phút đi bộ',
        'Ban công riêng biệt và khu spa dành riêng cho cư dân',
        'Gần các trường đại học danh tiếng thế giới (ICL, KCL)',
      ],
    },
    image: londonImg,
  },
  {
    id: 'manchester-mediacity',
    title: {
      en: 'The MediaCity Wharf Residence',
      vi: 'Căn Hộ Cao Cấp MediaCity Wharf',
    },
    city: 'Manchester',
    address: {
      en: 'Salford Quays, Manchester M50',
      vi: 'Khu bến cảng Salford Quays, Manchester M50',
    },
    priceGBP: 320000,
    estYield: 6.8,
    bedrooms: 2,
    bathrooms: 2,
    sizeSqm: 68,
    sizeSqft: 732,
    status: 'Off-plan',
    completionDate: {
      en: 'Q4 2027',
      vi: 'Quý 4/2027',
    },
    description: {
      en: 'A superb off-plan 2-bedroom apartment located in the heart of Manchester\'s media and digital tech hub. Known for high rental yields and strong tenant demand from BBC/ITV professionals. Exceptional capital appreciation forecasts with complete developer guarantees.',
      vi: 'Căn hộ 2 phòng ngủ (Off-plan) tọa lạc tại trung tâm truyền thông và công nghệ số lớn nhất nước Anh ở Manchester. Thừa hưởng tỷ suất cho thuê vượt trội và nhu cầu thuê cực lớn từ nhân viên BBC/ITV. Dự báo tăng trưởng giá trị tài sản mạnh mẽ cùng các cam kết từ chủ đầu tư uy tín.',
    },
    highlights: {
      en: [
        'Projected 6.8% high rental yield',
        'Located adjacent to BBC & ITV headquarters',
        'Fully managed hands-off investment option',
        'Private resident cinema and premium co-working hub',
      ],
      vi: [
        'Tỷ suất lợi nhuận cho thuê dự kiến cực cao 6.8%',
        'Nằm ngay sát trụ sở chính của đài BBC & ITV',
        'Giải pháp quản lý vận hành cho thuê trọn gói (Hands-off)',
        'Rạp chiếu phim nội khu và không gian làm việc chung cao cấp',
      ],
    },
    image: manchesterImg,
  },
  {
    id: 'birmingham-arden',
    title: {
      en: 'Arden Gardens Townhouses',
      vi: 'Nhà Phố Liền Kề Arden Gardens',
    },
    city: 'Birmingham',
    address: {
      en: 'Digbeth Regeneration Zone, Birmingham B5',
      vi: 'Khu tái thiết đô thị Digbeth, Birmingham B5',
    },
    priceGBP: 245000,
    estYield: 6.2,
    bedrooms: 1,
    bathrooms: 1,
    sizeSqm: 52,
    sizeSqft: 560,
    status: 'Off-plan',
    completionDate: {
      en: 'Q2 2028',
      vi: 'Quý 2/2028',
    },
    description: {
      en: 'A smart 1-bedroom duplex townhouse in Birmingham\'s trendiest district. Situated within the high-profile HS2 high-speed rail corridor, bridging Birmingham to London in under 45 minutes. A prime entry-level investment with tremendous growth potential.',
      vi: 'Căn hộ nhà phố thông tầng 1 phòng ngủ thông minh tại khu vực sầm uất bậc nhất Birmingham. Nằm trong vành đai phát triển đường sắt cao tốc HS2, rút ngắn thời gian di chuyển từ Birmingham đến London xuống dưới 45 phút. Kênh đầu tư giá trị tối ưu với tiềm năng tăng giá đột phá.',
    },
    highlights: {
      en: [
        '8-minute walk to future HS2 Curzon Street station',
        'Premium high-specification brick townhouse architecture',
        'Affordable entry point into UK property market',
        'Thriving local rental market driven by young professionals',
      ],
      vi: [
        'Cách ga tàu cao tốc HS2 Curzon Street chỉ 8 phút đi bộ',
        'Kiến trúc nhà phố gạch đỏ cổ điển kết hợp thép hiện đại',
        'Mức giá tiếp cận lý tưởng cho thị trường bất động sản Anh',
        'Thị trường thuê nhộn nhịp thúc đẩy bởi giới trẻ và chuyên gia',
      ],
    },
    image: birminghamImg,
  },
  {
    id: 'newcastle-quayside',
    title: {
      en: 'The Quayside Vista Apartments',
      vi: 'Căn Hộ Cao Cấp Quayside Vista',
    },
    city: 'Newcastle',
    address: {
      en: 'Newcastle Quayside, Newcastle upon Tyne NE1',
      vi: 'Khu cảng sông Quayside, Newcastle upon Tyne NE1',
    },
    priceGBP: 215000,
    estYield: 7.2,
    bedrooms: 2,
    bathrooms: 2,
    sizeSqm: 72,
    sizeSqft: 775,
    status: 'Completed',
    completionDate: {
      en: 'Ready to Move In',
      vi: 'Sẵn sàng bàn giao',
    },
    description: {
      en: 'An elegant, ready-to-move-in 2-bedroom luxury apartment with stunning panoramic views of the River Tyne and its iconic bridges. Situated in the vibrant Quayside area, this property is perfect for professional lets with superb transport links and high student/young professional demand.',
      vi: 'Căn hộ 2 phòng ngủ sang trọng sẵn sàng bàn giao với tầm nhìn toàn cảnh ra Sông Tyne thơ mộng và các cây cầu biểu tượng. Tọa lạc tại khu vực Quayside sôi động, dự án là lựa chọn lý tưởng cho giới trẻ chuyên gia thuê nhà với mạng lưới giao thông thuận tiện và nhu cầu cao từ sinh viên.',
    },
    highlights: {
      en: [
        'Stunning dual-aspect River Tyne and bridge views',
        'Projected 7.2% high net rental yield',
        '5-minute walk to world-class restaurants & cultural center',
        'High rental demand from Newcastle and Northumbria University staff/students',
      ],
      vi: [
        'Tầm nhìn tuyệt đẹp hướng trực diện Sông Tyne và các cây cầu nổi tiếng',
        'Tỷ suất lợi nhuận cho thuê ròng dự kiến đạt tới 7.2%',
        'Chỉ 5 phút đi bộ đến các nhà hàng đẳng cấp thế giới & trung tâm văn hóa',
        'Nhu cầu thuê nhà cực lớn từ đội ngũ giảng viên, sinh viên Đại học Newcastle & Northumbria',
      ],
    },
    image: newcastleImg,
  },
];

export const BENEFITS: InvestmentBenefit[] = [
  {
    id: 'legal',
    title: {
      en: 'Robust Legal & Safe Haven',
      vi: 'Hệ Thống Pháp Lý Vững Chắc',
    },
    description: {
      en: 'The UK freehold and leasehold registry offers supreme legal protection, secure ownership rights, and absolute asset transparency for international investors.',
      vi: 'Hệ thống sở hữu đất đai lâu dài (Freehold) và có thời hạn (Leasehold) của Anh quốc đem lại sự bảo vệ pháp lý tối đa, quyền sở hữu minh bạch và tuyệt đối an toàn.',
    },
    icon: 'Shield',
  },
  {
    id: 'yield',
    title: {
      en: 'Exceptional Rental Yields',
      vi: 'Tỷ Suất Sinh Lời Cho Thuê Ổn Định',
    },
    description: {
      en: 'Cities like Manchester and Birmingham generate robust average net yields between 6% and 7.5%, significantly outperforming traditional Asian markets.',
      vi: 'Các thành phố lớn như Manchester và Birmingham tạo ra mức lợi nhuận cho thuê thực tế từ 6% đến 7.5%, vượt trội so với các thị trường truyền thống tại châu Á.',
    },
    icon: 'Percent',
  },
  {
    id: 'currency',
    title: {
      en: 'Stable Pound Sterling (GBP)',
      vi: 'Bảo Toàn Tài Sản Bằng Bảng Anh (GBP)',
    },
    description: {
      en: 'Diveristy your capital into one of the world\'s strongest and most stable global reserve currencies to hedge against inflation and currency depreciation.',
      vi: 'Đa dạng hóa danh mục đầu tư bằng đồng Bảng Anh (GBP) - một trong những đồng tiền mạnh và ổn định nhất thế giới nhằm phòng ngừa rủi ro lạm phát và mất giá nội tệ.',
    },
    icon: 'TrendingUp',
  },
  {
    id: 'education',
    title: {
      en: 'World-Class Education Anchor',
      vi: 'Hỗ Trợ Du Học & Định Cư Giáo Dục',
    },
    description: {
      en: 'Secure premium accommodation for your children studying in global elite institutions like UCL, Imperial, or Manchester, while saving on rental costs.',
      vi: 'Đảm bảo nơi an cư lý tưởng cho con em học tập tại các trường đại học hàng đầu thế giới (UCL, Imperial, Manchester...), đồng thời tích lũy tài sản và tiết kiệm chi phí thuê nhà.',
    },
    icon: 'GraduationCap',
  },
];

export const PURCHASE_STEPS: GuideStep[] = [
  {
    step: 1,
    title: {
      en: 'Financial Strategy & Reservation',
      vi: 'Xây Dựng Tài Chính & Đặt Cọc',
    },
    description: {
      en: 'Select your target property. Secure the plot with a reservation fee (typically £2,000 to £5,000) and appoint a UK-qualified solicitor specialized in foreign buyer transactions.',
      vi: 'Lựa chọn bất động sản phù hợp. Đặt cọc giữ chỗ (thường từ £2,000 đến £5,000) và ủy quyền cho đơn vị luật sư Vương Quốc Anh chuyên trách cho nhà đầu tư nước ngoài.',
    },
  },
  {
    step: 2,
    title: {
      en: 'Legal Exchange of Contracts',
      vi: 'Ký Hợp Đồng Mua Bán (Exchange)',
    },
    description: {
      en: 'Your solicitor reviews the property deeds, searches, and contract. Within 21-28 days, you exchange contracts and pay the initial exchange deposit (typically 10% to 20%).',
      vi: 'Luật sư rà soát kỹ lưỡng hồ sơ pháp lý, lịch sử đất và hợp đồng. Trong vòng 21-28 ngày, hai bên tiến hành ký hợp đồng chính thức và thanh toán đợt 1 (thường từ 10% đến 20%).',
    },
  },
  {
    step: 3,
    title: {
      en: 'Construction Installments & Mortgages',
      vi: 'Giai Đoạn Xây Dựng & Vay Ngân Hàng',
    },
    description: {
      en: 'For off-plan properties, pay scheduled construction installments. If required, our mortgage brokers will assist you in securing a UK buy-to-let mortgage for up to 65% of the value.',
      vi: 'Đối với dự án đang xây dựng, thanh toán theo tiến độ. Nếu cần, đội ngũ của chúng tôi sẽ hỗ trợ quý khách làm thủ tục vay thế chấp ngân hàng Anh với hạn mức tới 65% giá trị.',
    },
  },
  {
    step: 4,
    title: {
      en: 'Completion & Professional Letting',
      vi: 'Bàn Giao & Quản Lý Vận Hành Cho Thuê',
    },
    description: {
      en: 'Upon completion, the remaining balance is paid. Our local property management partners handle key collection, resident vetting, and monthly rental collection directly to your account.',
      vi: 'Khi bàn giao, thanh toán nốt phần còn lại. Đối tác quản lý bản địa của chúng tôi sẽ nhận bàn giao khóa, tìm kiếm và sàng lọc khách thuê, chuyển khoản tiền thuê trực tiếp về tài khoản quý khách.',
    },
  },
];

export const TRANSLATIONS = {
  en: {
    brandName: 'Carrick Properties',
    brandTagline: 'Gateway to UK Premium Real Estate',
    navHome: 'Home',
    navProperties: 'Investments',
    navGuide: 'How to Invest',
    navContact: 'Contact Us',
    
    heroTitle: 'Secure Your Capital in Premium UK Real Estate',
    heroSubtitle: 'Tailored property opportunities in London, Manchester, and Birmingham for astute Vietnamese investors. High yields, secure legal framework, and end-to-end management.',
    heroCTA: 'View Investments',
    heroContactCTA: 'Consult an Advisor',

    statsYield: '6.5% Avg Yield',
    statsYieldDesc: 'High rental returns',
    statsGrowth: '15%+ Growth',
    statsGrowthDesc: 'Forecasted over 5 years',
    statsSecure: '100% Secure',
    statsSecureDesc: 'UK Freehold/Leasehold law',

    filterTitle: 'Curated Opportunities',
    filterSubtitle: 'Filter by city, pricing, or project status to find your matching investment profile.',
    allCities: 'All Cities',
    london: 'London',
    manchester: 'Manchester',
    birmingham: 'Birmingham',
    allStatuses: 'All Statuses',
    completed: 'Completed / Ready to Move In',
    offPlan: 'Off-Plan / Under Construction',
    filterPriceLabel: 'Max Price',
    filterYieldLabel: 'Min Yield',
    resetFilters: 'Reset Filters',

    propertyBeds: 'Beds',
    propertyBaths: 'Baths',
    propertySize: 'Size',
    propertyYield: 'Est. Net Yield',
    propertyCompletion: 'Completion',
    propertyStatus: 'Status',
    inquireNow: 'Inquire Now',
    requestDetails: 'Request Details & Brochure',
    close: 'Close',

    benefitsTitle: 'Why Invest in UK Real Estate?',
    benefitsSubtitle: 'A stable, global hub offering unbeatable asset security, steady cash flow, and educational foundations for Vietnamese families.',

    guideTitle: 'The Path to Ownership for Vietnamese Investors',
    guideSubtitle: 'An structured, legally secure process managed entirely on your behalf from Vietnam. No UK residency required.',
    guideNote: 'Note: All monetary transfers and legal filings conform fully to UK financial regulation and State Bank of Vietnam investment guidelines.',

    contactTitle: 'Request a Private Consultation',
    contactSubtitle: 'Our expert bilingual team is ready to guide you on tax, legal steps, mortgage structures, and current premium availability.',
    contactFormName: 'Full Name',
    contactFormEmail: 'Email Address',
    contactFormPhone: 'Phone Number (Zalo / WhatsApp)',
    contactFormPrefContact: 'Preferred Contact Channel',
    contactFormPrefLanguage: 'Preferred Communication Language',
    contactFormInterest: 'Property of Interest',
    contactFormGeneral: 'General UK Investment Inquiry',
    contactFormMessage: 'Your Message / Inquiry Details',
    contactFormSubmit: 'Submit Inquiry',
    contactFormSubmitting: 'Processing Inquiry...',
    contactFormSuccess: 'Thank you! Your inquiry has been logged securely. Our senior advisor will contact you within 24 hours via your preferred channel.',
    contactFormError: 'Please fill in all required fields correctly.',

    zalo: 'Zalo',
    whatsapp: 'WhatsApp',
    email: 'Email',
    phone: 'Direct Call',

    adminTab: 'Active Leads',
    adminView: 'Inquiry Log (Admin View)',
    adminIntro: 'This localized administration log displays real-time inquiries submitted. In a production build, these hook directly into your CRM.',
    adminEmpty: 'No inquiries registered yet. Submit the contact form below to test the database pipeline.',
    adminName: 'Name',
    adminContact: 'Contact Info',
    adminProperty: 'Property Interest',
    adminLanguage: 'Lang',
    adminMessage: 'Message',
    adminDate: 'Submitted',
    adminStatus: 'Status',
  },
  vi: {
    brandName: 'Carrick Properties',
    brandTagline: 'Cầu Nối Bất Động Sản Cao Cấp Vương Quốc Anh',
    navHome: 'Trang Chủ',
    navProperties: 'Danh Mục Đầu Tư',
    navGuide: 'Quy Trình Đầu Tư',
    navContact: 'Liên Hệ',

    heroTitle: 'Bảo Toàn Và Tăng Trưởng Tài Sản Tại Vương Quốc Anh',
    heroSubtitle: 'Cơ hội đầu tư bất động sản chọn lọc tại London, Manchester và Birmingham dành riêng cho nhà đầu tư Việt Nam. Lợi nhuận cao, pháp lý an toàn, quản lý trọn gói từ xa.',
    heroCTA: 'Xem Danh Mục',
    heroContactCTA: 'Nhận Tư Vấn Ngay',

    statsYield: '6.5% Lợi Nhuận TB',
    statsYieldDesc: 'Tỷ suất cho thuê vượt trội',
    statsGrowth: '15%+ Tăng Trưởng',
    statsGrowthDesc: 'Dự kiến trong 5 năm tới',
    statsSecure: '100% An Toàn',
    statsSecureDesc: 'Pháp lý sở hữu vĩnh viễn/lâu dài',

    filterTitle: 'Danh Mục Đầu Tư Chọn Lọc',
    filterSubtitle: 'Lọc bất động sản theo thành phố, ngân sách hoặc tiến độ dự án để tìm kiếm sản phẩm phù hợp nhất.',
    allCities: 'Tất cả thành phố',
    london: 'London',
    manchester: 'Manchester',
    birmingham: 'Birmingham',
    allStatuses: 'Tất cả trạng thái',
    completed: 'Đã hoàn thành / Bàn giao ngay',
    offPlan: 'Dự án (Off-plan) / Đang xây dựng',
    filterPriceLabel: 'Ngân sách tối đa',
    filterYieldLabel: 'Tỷ suất tối thiểu',
    resetFilters: 'Xóa bộ lọc',

    propertyBeds: 'PN',
    propertyBaths: 'WC',
    propertySize: 'Diện tích',
    propertyYield: 'Lợi suất cho thuê',
    propertyCompletion: 'Bàn giao',
    propertyStatus: 'Trạng thái',
    inquireNow: 'Nhận báo giá',
    requestDetails: 'Yêu cầu tài liệu & Tài liệu dự án',
    close: 'Đóng',

    benefitsTitle: 'Tại Sao Nên Đầu Tư Vào Bất Động Sản Anh?',
    benefitsSubtitle: 'Thị trường bất động sản ổn định, pháp lý minh bạch hàng đầu thế giới, mang lại dòng tiền đều đặn và là bệ phóng giáo dục vững chắc cho con em du học.',

    guideTitle: 'Quy Trình Sở Hữu Cho Nhà Đầu Tư Việt Nam',
    guideSubtitle: 'Quy trình đầu tư chặt chẽ, an toàn pháp lý tuyệt đối và được hỗ trợ trọn gói từ Việt Nam mà không cần cư trú tại Anh.',
    guideNote: 'Lưu ý: Mọi giao dịch chuyển tiền và hồ sơ pháp lý đều tuân thủ nghiêm ngặt các quy định tài chính của Vương quốc Anh và hướng dẫn của Ngân hàng Nhà nước Việt Nam.',

    contactTitle: 'Đăng Ký Tư Vấn Riêng Tư',
    contactSubtitle: 'Đội ngũ chuyên viên song ngữ giàu kinh nghiệm của chúng tôi sẵn sàng giải đáp về thuế, quy trình pháp lý, vay ngân hàng và quỹ căn đẹp nhất.',
    contactFormName: 'Họ và Tên',
    contactFormEmail: 'Địa chỉ Email',
    contactFormPhone: 'Số điện thoại (Zalo / WhatsApp)',
    contactFormPrefContact: 'Hình thức liên hệ mong muốn',
    contactFormPrefLanguage: 'Ngôn ngữ giao tiếp ưu tiên',
    contactFormInterest: 'Dự án quan tâm',
    contactFormGeneral: 'Tư vấn đầu tư chung (Anh Quốc)',
    contactFormMessage: 'Nội dung tin nhắn / Câu hỏi chi tiết',
    contactFormSubmit: 'Gửi Yêu Cầu Tư Vấn',
    contactFormSubmitting: 'Đang xử lý yêu cầu...',
    contactFormSuccess: 'Cảm ơn quý khách! Yêu cầu của quý khách đã được ghi nhận. Chuyên viên tư vấn cấp cao của chúng tôi sẽ liên hệ trong vòng 24 giờ qua kênh liên lạc ưu tiên.',
    contactFormError: 'Vui lòng điền đầy đủ và chính xác các thông tin bắt buộc.',

    zalo: 'Zalo',
    whatsapp: 'WhatsApp',
    email: 'Email',
    phone: 'Gọi điện trực tiếp',

    adminTab: 'Khách hàng quan tâm',
    adminView: 'Nhật ký yêu cầu (Góc nhìn Quản trị)',
    adminIntro: 'Nhật ký nội bộ hiển thị các yêu cầu liên hệ theo thời gian thực để chạy thử ứng dụng. Trong môi trường thực tế, dữ liệu này sẽ đồng bộ trực tiếp vào CRM.',
    adminEmpty: 'Chưa có yêu cầu nào được ghi nhận. Hãy gửi biểu mẫu liên hệ bên dưới để chạy thử luồng dữ liệu.',
    adminName: 'Họ Tên',
    adminContact: 'Liên hệ',
    adminProperty: 'Dự án quan tâm',
    adminLanguage: 'Ngôn ngữ',
    adminMessage: 'Lời nhắn',
    adminDate: 'Thời gian',
    adminStatus: 'Trạng thái',
  },
};
