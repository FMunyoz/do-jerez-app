/**
 * Utilidades de localización
 * 
 * Funciones helper para trabajar con contenido multiidioma.
 */

import { Product, LocalizedProduct, Language } from '../types/product';

/**
 * Convierte un producto a su versión localizada
 * 
 * @param product - Producto con contenido en todos los idiomas
 * @param language - Idioma deseado
 * @returns Producto con contenido solo en el idioma especificado
 */
export const localizeProduct = (product: Product, language: Language): LocalizedProduct => {
  const content = product.i18n[language];
  
  if (!content) {
    // Fallback a español si el idioma no está disponible
    console.warn(`Language ${language} not available for product ${product.id}, falling back to Spanish`);
    return {
      ...product,
      content: product.i18n.es,
      language: 'es',
    };
  }

  return {
    ...product,
    content,
    language,
  };
};

/**
 * Localiza múltiples productos
 */
export const localizeProducts = (products: Product[], language: Language): LocalizedProduct[] => {
  return products.map((product) => localizeProduct(product, language));
};

/**
 * Obtiene el disclaimer localizado de un producto (si tiene)
 */
export const getLocalizedDisclaimer = (product: Product, language: Language): string | null => {
  if (!product.do.disclaimer) {
    return null;
  }
  
  return product.do.disclaimer[language] || product.do.disclaimer.es;
};

/**
 * Nombres de idiomas en su propio idioma (para el selector)
 */
export const languageNames: Record<Language, string> = {
  es: 'Español',
  en: 'English',
  fr: 'Français',
  de: 'Deutsch',
  pt: 'Português',
  it: 'Italiano',
  zh: '中文',
  ja: '日本語',
};

/**
 * Nombres de categorías localizados
 */
export const categoryNames: Record<Language, Record<Product['category'], string>> = {
  es: {
    sherry: 'Vinos de Jerez',
    vermouth: 'Vermouth',
    vinegar: 'Vinagre',
    brandy: 'Brandy',
  },
  en: {
    sherry: 'Sherry Wines',
    vermouth: 'Vermouth',
    vinegar: 'Vinegar',
    brandy: 'Brandy',
  },
  fr: {
    sherry: 'Vins de Jerez',
    vermouth: 'Vermouth',
    vinegar: 'Vinaigre',
    brandy: 'Brandy',
  },
  de: {
    sherry: 'Sherry-Weine',
    vermouth: 'Wermut',
    vinegar: 'Essig',
    brandy: 'Brandy',
  },
  pt: {
    sherry: 'Vinhos de Jerez',
    vermouth: 'Vermute',
    vinegar: 'Vinagre',
    brandy: 'Brandy',
  },
  it: {
    sherry: 'Vini di Jerez',
    vermouth: 'Vermouth',
    vinegar: 'Aceto',
    brandy: 'Brandy',
  },
  zh: {
    sherry: '赫雷斯葡萄酒',
    vermouth: '苦艾酒',
    vinegar: '醋',
    brandy: '白兰地',
  },
  ja: {
    sherry: 'シェリーワイン',
    vermouth: 'ベルムット',
    vinegar: '酢',
    brandy: 'ブランデー',
  },
};

/**
 * Obtiene el nombre localizado de una categoría
 */
export const getCategoryName = (category: Product['category'], language: Language): string => {
  return categoryNames[language][category] || categoryNames.es[category];
};
