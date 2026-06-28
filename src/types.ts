/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'en' | 'vi';

export interface Property {
  id: string;
  title: {
    en: string;
    vi: string;
  };
  city: 'London' | 'Manchester' | 'Birmingham' | 'Newcastle';
  address: {
    en: string;
    vi: string;
  };
  priceGBP: number;
  estYield: number; // percentage, e.g. 5.8
  bedrooms: number;
  bathrooms: number;
  sizeSqm: number;
  sizeSqft: number;
  status: 'Completed' | 'Off-plan';
  completionDate: {
    en: string;
    vi: string;
  };
  description: {
    en: string;
    vi: string;
  };
  highlights: {
    en: string[];
    vi: string[];
  };
  image: string;
}

export interface Inquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  preferredLanguage: Language;
  preferredContact: 'zalo' | 'whatsapp' | 'email' | 'phone';
  propertyId?: string; // empty means General Inquiry
  propertyName?: string;
  message: string;
  createdAt: string;
  status: 'new' | 'contacted' | 'resolved';
}

export interface InvestmentBenefit {
  id: string;
  title: {
    en: string;
    vi: string;
  };
  description: {
    en: string;
    vi: string;
  };
  icon: string;
}

export interface GuideStep {
  step: number;
  title: {
    en: string;
    vi: string;
  };
  description: {
    en: string;
    vi: string;
  };
}
