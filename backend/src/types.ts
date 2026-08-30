/**
 * Types for the DO Jerez Backend API
 */

export type Language = 'es' | 'en' | 'fr' | 'de' | 'pt' | 'it' | 'zh' | 'ja';

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatRequest {
  message: string;
  language: Language;
  conversationHistory?: Message[];
}

export interface ChatResponse {
  response: string;
  sources?: string[];
  language: Language;
}

export interface ProductCard {
  id: string;
  slug: string;
  category: string;
  type: string;
  do: {
    protected: boolean;
    name: string;
    disclaimer: any;
  };
  i18n: Record<Language, {
    name: string;
    shortDescription: string;
    fullDescription: string;
    tastingNotes?: any;
    pairings?: any;
    serviceNotes?: string;
  }>;
  technical?: any;
  service?: any;
  meta?: any;
}

export interface ProducerCard {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  foundedYear?: number;
  location: {
    city: string;
    address?: string;
  };
  denominations: string[];
  i18n: Record<Language, {
    description: string;
    history?: string;
    philosophy?: string;
  }>;
  productLines?: any;
  meta?: any;
}

export interface GlossaryTerm {
  id: string;
  category: string;
  i18n: Record<Language, {
    term: string;
    definition: string;
    etymology?: string;
    relatedTerms?: string[];
    notes?: string;
  }>;
}

export interface GlossaryFile {
  glossary: {
    version: string;
    lastUpdated: string;
    category: string;
    terms: GlossaryTerm[];
  };
}

export interface ContentIndex {
  products: ProductCard[];
  producers: ProducerCard[];
  glossary: GlossaryTerm[];
}
