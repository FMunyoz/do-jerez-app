/**
 * Content Loader - Loads and indexes all JSON content from docs/data/
 * Implements simple in-memory RAG for the DO Jerez knowledge base
 */

import * as fs from 'fs';
import * as path from 'path';
import { ContentIndex, ProductCard, ProducerCard, GlossaryFile, GlossaryTerm, Language } from './types';

export class ContentLoader {
  private contentIndex: ContentIndex = {
    products: [],
    producers: [],
    glossary: []
  };

  private dataPath: string;

  constructor(dataPath?: string) {
    // Default to ../docs/data relative to backend root
    this.dataPath = dataPath || path.join(__dirname, '../../docs/data');
  }

  /**
   * Load all content from JSON files into memory
   */
  async loadAll(): Promise<void> {
    console.log('📚 Loading content from:', this.dataPath);

    try {
      // Load products
      await this.loadProducts();
      
      // Load producers
      await this.loadProducers();
      
      // Load glossary
      await this.loadGlossary();

      console.log('✅ Content loaded successfully:');
      console.log(`   - Products: ${this.contentIndex.products.length}`);
      console.log(`   - Producers: ${this.contentIndex.producers.length}`);
      console.log(`   - Glossary terms: ${this.contentIndex.glossary.length}`);
    } catch (error) {
      console.error('❌ Error loading content:', error);
      throw error;
    }
  }

  /**
   * Load all product cards
   */
  private async loadProducts(): Promise<void> {
    const productsPath = path.join(this.dataPath, 'products');
    const categories = ['sherry', 'vinegar', 'vermouth'];

    for (const category of categories) {
      const categoryPath = path.join(productsPath, category);
      
      if (!fs.existsSync(categoryPath)) {
        console.warn(`⚠️  Category path not found: ${categoryPath}`);
        continue;
      }

      const files = fs.readdirSync(categoryPath).filter(f => f.endsWith('.json'));
      
      for (const file of files) {
        const filePath = path.join(categoryPath, file);
        const content = fs.readFileSync(filePath, 'utf-8');
        const product: ProductCard = JSON.parse(content);
        this.contentIndex.products.push(product);
      }
    }
  }

  /**
   * Load all producer cards
   */
  private async loadProducers(): Promise<void> {
    const producersPath = path.join(this.dataPath, 'producers');
    
    if (!fs.existsSync(producersPath)) {
      console.warn(`⚠️  Producers path not found: ${producersPath}`);
      return;
    }

    const files = fs.readdirSync(producersPath).filter(f => f.endsWith('.json') && f !== 'producers-mapping.json');
    
    for (const file of files) {
      const filePath = path.join(producersPath, file);
      const content = fs.readFileSync(filePath, 'utf-8');
      const producer: ProducerCard = JSON.parse(content);
      this.contentIndex.producers.push(producer);
    }
  }

  /**
   * Load all glossary terms
   */
  private async loadGlossary(): Promise<void> {
    const glossaryPath = path.join(this.dataPath, 'glossary');
    
    if (!fs.existsSync(glossaryPath)) {
      console.warn(`⚠️  Glossary path not found: ${glossaryPath}`);
      return;
    }

    const files = fs.readdirSync(glossaryPath).filter(f => f.endsWith('.json'));
    
    for (const file of files) {
      const filePath = path.join(glossaryPath, file);
      const content = fs.readFileSync(filePath, 'utf-8');
      const glossaryFile: GlossaryFile = JSON.parse(content);
      
      // Extract all terms from the file
      if (glossaryFile.glossary && glossaryFile.glossary.terms) {
        this.contentIndex.glossary.push(...glossaryFile.glossary.terms);
      }
    }
  }

  /**
   * Search for relevant content based on user query
   * Simple keyword-based search for MVP
   */
  searchContent(query: string, language: Language, maxResults: number = 5): {
    products: ProductCard[];
    producers: ProducerCard[];
    glossary: GlossaryTerm[];
  } {
    const normalizedQuery = this.normalizeText(query);
    const keywords = normalizedQuery.split(/\s+/).filter(k => k.length > 2);

    // Search products
    const products = this.contentIndex.products
      .map(product => ({
        product,
        score: this.scoreProduct(product, keywords, language)
      }))
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, maxResults)
      .map(item => item.product);

    // Search producers
    const producers = this.contentIndex.producers
      .map(producer => ({
        producer,
        score: this.scoreProducer(producer, keywords, language)
      }))
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, maxResults)
      .map(item => item.producer);

    // Search glossary
    const glossary = this.contentIndex.glossary
      .map(term => ({
        term,
        score: this.scoreGlossaryTerm(term, keywords, language)
      }))
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, maxResults)
      .map(item => item.term);

    return { products, producers, glossary };
  }

  /**
   * Score a product based on keyword matches
   */
  private scoreProduct(product: ProductCard, keywords: string[], language: Language): number {
    let score = 0;
    const i18nData = product.i18n[language] || product.i18n['es'];

    // Check name (high weight)
    const name = this.normalizeText(i18nData.name);
    keywords.forEach(keyword => {
      if (name.includes(keyword)) score += 10;
    });

    // Check type and category (high weight)
    const type = this.normalizeText(product.type);
    const category = this.normalizeText(product.category);
    keywords.forEach(keyword => {
      if (type.includes(keyword)) score += 8;
      if (category.includes(keyword)) score += 8;
    });

    // Check descriptions (medium weight)
    const shortDesc = this.normalizeText(i18nData.shortDescription);
    const fullDesc = this.normalizeText(i18nData.fullDescription);
    keywords.forEach(keyword => {
      if (shortDesc.includes(keyword)) score += 3;
      if (fullDesc.includes(keyword)) score += 2;
    });

    // Check pairings (low weight)
    if (i18nData.pairings) {
      const pairingsText = this.normalizeText(JSON.stringify(i18nData.pairings));
      keywords.forEach(keyword => {
        if (pairingsText.includes(keyword)) score += 1;
      });
    }

    return score;
  }

  /**
   * Score a producer based on keyword matches
   */
  private scoreProducer(producer: ProducerCard, keywords: string[], language: Language): number {
    let score = 0;
    const i18nData = producer.i18n[language] || producer.i18n['es'];

    // Check name (high weight)
    const name = this.normalizeText(producer.name);
    keywords.forEach(keyword => {
      if (name.includes(keyword)) score += 10;
    });

    // Check descriptions (medium weight)
    const description = this.normalizeText(i18nData.description);
    keywords.forEach(keyword => {
      if (description.includes(keyword)) score += 3;
    });

    // Check history and philosophy (low weight)
    if (i18nData.history) {
      const history = this.normalizeText(i18nData.history);
      keywords.forEach(keyword => {
        if (history.includes(keyword)) score += 1;
      });
    }

    return score;
  }

  /**
   * Score a glossary term based on keyword matches
   */
  private scoreGlossaryTerm(term: GlossaryTerm, keywords: string[], language: Language): number {
    let score = 0;
    const i18nData = term.i18n[language] || term.i18n['es'];

    // Check term (high weight)
    const termText = this.normalizeText(i18nData.term);
    keywords.forEach(keyword => {
      if (termText.includes(keyword)) score += 10;
    });

    // Check definition (medium weight)
    const definition = this.normalizeText(i18nData.definition);
    keywords.forEach(keyword => {
      if (definition.includes(keyword)) score += 3;
    });

    return score;
  }

  /**
   * Normalize text for search (lowercase, remove accents, etc.)
   */
  private normalizeText(text: string): string {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // Remove accents
      .replace(/[^\w\s]/g, ' ') // Replace punctuation with spaces
      .replace(/\s+/g, ' ') // Normalize whitespace
      .trim();
  }

  /**
   * Get the full content index (for debugging)
   */
  getIndex(): ContentIndex {
    return this.contentIndex;
  }
}
