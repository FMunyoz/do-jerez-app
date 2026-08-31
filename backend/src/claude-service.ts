/**
 * Claude AI Service - Handles communication with Anthropic's Claude API
 */

import Anthropic from '@anthropic-ai/sdk';
import * as fs from 'fs';
import * as path from 'path';
import { Message, Language, ProductCard, ProducerCard, GlossaryTerm } from './types';

export class ClaudeService {
  private client: Anthropic;
  private model: string;
  private maxTokens: number;
  private effort: 'low' | 'medium' | 'high' | 'xhigh' | 'max';
  private systemPrompt: string;

  constructor() {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    
    if (!apiKey) {
      throw new Error('ANTHROPIC_API_KEY environment variable is required');
    }

    this.client = new Anthropic({
      apiKey: apiKey,
    });

    // Configuration for Claude 5 models (temperature and top_p are deprecated)
    this.model = process.env.CLAUDE_MODEL || 'claude-sonnet-5';
    this.maxTokens = parseInt(process.env.CLAUDE_MAX_TOKENS || '1024');
    // Effort replaces temperature: low/medium/high/xhigh/max
    // 'medium' is roughly equivalent to the old temperature=0.3
    this.effort = (process.env.CLAUDE_EFFORT as any) || 'medium';

    // Load system prompt
    this.systemPrompt = this.loadSystemPrompt();
  }

  /**
   * Load the system prompt from the markdown file
   */
  private loadSystemPrompt(): string {
    const promptPath = path.join(__dirname, '../../docs/ia-conversacional/system-prompt-v1.md');
    
    try {
      const content = fs.readFileSync(promptPath, 'utf-8');
      
      // Extract the main system prompt from the markdown
      // The actual prompt starts after "## 1. System Prompt Principal" and the code block
      const match = content.match(/```\n([\s\S]*?)\n```/);
      
      if (match && match[1]) {
        return match[1].trim();
      }
      
      // Fallback: use the entire content if we can't extract the prompt
      console.warn('⚠️  Could not extract system prompt from markdown, using full content');
      return content;
    } catch (error) {
      console.error('❌ Error loading system prompt:', error);
      throw new Error('Failed to load system prompt');
    }
  }

  /**
   * Build context from retrieved content
   */
  private buildContext(
    products: ProductCard[],
    producers: ProducerCard[],
    glossary: GlossaryTerm[],
    language: Language
  ): string {
    const sections: string[] = [];

    // Add products context
    if (products.length > 0) {
      sections.push('## Productos relevantes:\n');
      products.forEach(product => {
        const i18n = product.i18n[language] || product.i18n['es'];
        sections.push(`### ${i18n.name} (${product.type})`);
        sections.push(`**Categoría:** ${product.category}`);
        sections.push(`**DO:** ${product.do.protected ? product.do.name : 'Sin DO'}`);
        sections.push(`**Descripción:** ${i18n.shortDescription}`);
        
        if (product.technical) {
          sections.push(`**Datos técnicos:**`);
          if (product.technical.alcoholContent) {
            sections.push(`- Graduación alcohólica: ${product.technical.alcoholContent.typical || product.technical.alcoholContent.min}-${product.technical.alcoholContent.max}%`);
          }
          if (product.technical.agingType) {
            sections.push(`- Tipo de crianza: ${product.technical.agingType}`);
          }
        }
        
        if (i18n.pairings && i18n.pairings.dishes) {
          sections.push(`**Maridajes:** ${i18n.pairings.dishes.slice(0, 5).join(', ')}`);
        }
        
        sections.push('');
      });
    }

    // Add producers context
    if (producers.length > 0) {
      sections.push('## Bodegas relevantes:\n');
      producers.forEach(producer => {
        const i18n = producer.i18n[language] || producer.i18n['es'];
        sections.push(`### ${producer.name}`);
        if (producer.foundedYear) {
          sections.push(`**Fundada:** ${producer.foundedYear}`);
        }
        sections.push(`**Ubicación:** ${producer.location.city}`);
        sections.push(`**Descripción:** ${i18n.description}`);
        sections.push('');
      });
    }

    // Add glossary context
    if (glossary.length > 0) {
      sections.push('## Términos técnicos relevantes:\n');
      glossary.forEach(term => {
        const i18n = term.i18n[language] || term.i18n['es'];
        sections.push(`### ${i18n.term}`);
        sections.push(i18n.definition);
        if (i18n.etymology) {
          sections.push(`*Etimología:* ${i18n.etymology}`);
        }
        sections.push('');
      });
    }

    return sections.join('\n');
  }

  /**
   * Generate a response using Claude API
   */
  async generateResponse(
    userMessage: string,
    language: Language,
    conversationHistory: Message[],
    retrievedContent: {
      products: ProductCard[];
      producers: ProducerCard[];
      glossary: GlossaryTerm[];
    }
  ): Promise<string> {
    try {
      // Build context from retrieved content
      const context = this.buildContext(
        retrievedContent.products,
        retrievedContent.producers,
        retrievedContent.glossary,
        language
      );

      // Build the system prompt (as per system-prompt-v1.md section 2.1)
      const fullSystemPrompt = `${this.systemPrompt}

Responde en ${this.getLanguageName(language)}.`;

      // Build messages array with context in <contexto> tags (as per section 2.1)
      const userMessageWithContext = context 
        ? `<contexto>\n${context}\n</contexto>\n\nPregunta del usuario: ${userMessage}`
        : `Pregunta del usuario: ${userMessage}`;

      const messages: Anthropic.MessageParam[] = [
        ...conversationHistory.map(msg => ({
          role: msg.role as 'user' | 'assistant',
          content: msg.content
        })),
        {
          role: 'user',
          content: userMessageWithContext
        }
      ];

      // Call Claude API (Claude 5 models use output_config.effort instead of temperature)
      const response = await this.client.messages.create({
        model: this.model,
        max_tokens: this.maxTokens,
        output_config: {
          effort: this.effort
        },
        system: fullSystemPrompt,
        messages: messages
      });

      // Extract text from response
      const textContent = response.content.find(block => block.type === 'text');
      
      if (!textContent || textContent.type !== 'text') {
        throw new Error('No text content in Claude response');
      }

      return textContent.text;
    } catch (error) {
      console.error('❌ Error calling Claude API:', error);
      
      if (error instanceof Anthropic.APIError) {
        throw new Error(`Claude API error: ${error.message}`);
      }
      
      throw error;
    }
  }

  /**
   * Get language name for the prompt
   */
  private getLanguageName(language: Language): string {
    const names: Record<Language, string> = {
      es: 'español',
      en: 'English',
      fr: 'français',
      de: 'Deutsch',
      pt: 'português',
      it: 'italiano',
      zh: '中文',
      ja: '日本語'
    };
    return names[language] || 'español';
  }

  /**
   * Test the connection to Claude API
   */
  async testConnection(): Promise<boolean> {
    try {
      const response = await this.client.messages.create({
        model: this.model,
        max_tokens: 100,
        messages: [{
          role: 'user',
          content: 'Hello, this is a test. Please respond with "OK".'
        }]
      });

      return response.content.length > 0;
    } catch (error) {
      console.error('❌ Claude API connection test failed:', error);
      return false;
    }
  }
}
