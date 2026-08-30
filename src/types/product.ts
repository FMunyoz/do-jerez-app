/**
 * Tipos TypeScript para productos de DO Jerez
 * 
 * Basados en el schema JSON oficial: docs/schemas/product-card.schema.json
 * Estos tipos garantizan type-safety en toda la app.
 */

/**
 * Idiomas soportados por la app
 */
export type Language = 'es' | 'en' | 'fr' | 'de' | 'pt' | 'it' | 'zh' | 'ja';

/**
 * Categorías de productos
 */
export type ProductCategory = 'sherry' | 'brandy' | 'vinegar' | 'vermouth';

/**
 * Contenido localizado de un producto
 */
export interface LocalizedContent {
  name: string;
  shortDescription: string;
  fullDescription: string;
  tastingNotes: {
    appearance: string;
    nose: string;
    palate: string;
  };
  pairings: {
    dishes: string[];
    cuisineTechniques: string[];
    ingredients: string[];
  };
  serviceNotes: string;
  culinaryUses?: string;
}

/**
 * Información de Denominación de Origen
 */
export interface DOInfo {
  protected: boolean;
  name: 'Jerez-Xérès-Sherry' | 'Manzanilla-Sanlúcar de Barrameda' | null;
  disclaimer: Record<Language, string> | null;
}

/**
 * Datos técnicos del producto
 */
export interface TechnicalData {
  alcoholContent?: {
    min: number;
    max: number;
    typical?: number;
  } | null;
  acidity?: {
    min: number;
  };
  residualSugar?: {
    category: 'dry' | 'medium' | 'sweet' | 'very_sweet';
    gPerLiter?: {
      min: number;
      max: number;
    };
  };
  agingType?: 'biological' | 'oxidative' | 'mixed' | 'solera' | null;
  minimumAging?: string;
  grapeVarieties?: string[];
  baseWine?: string;
}

/**
 * Datos de servicio
 */
export interface ServiceData {
  temperature: {
    min: number;
    max: number;
    ideal?: number;
  };
  glassType: string;
  decanting?: boolean;
  shelfLifeAfterOpening: string;
}

/**
 * Metadatos
 */
export interface MetaData {
  createdAt: string;
  updatedAt: string;
  verifiedAt?: string | null;
  verificationSources?: string[];
  status: 'draft' | 'pending_verification' | 'verified' | 'published';
}

/**
 * Relaciones con otros productos/bodegas
 */
export interface Relations {
  producers?: string[];
  relatedProducts?: string[];
  parentType?: string;
}

/**
 * Assets (imágenes, iconos)
 */
export interface Assets {
  heroImage?: string;
  galleryImages?: string[];
  icon?: string;
}

/**
 * Datos específicos de Sherry
 */
export interface SherrySpecific {
  style: 'generoso' | 'generoso_licor' | 'dulce_natural';
  agingSystem: 'criaderas_soleras' | 'añada' | 'mixed';
  veloFlor: boolean;
  fortified: true;
  vosVors?: 'VOS' | 'VORS' | null;
  enRama?: boolean;
}

/**
 * Datos específicos de Vermouth
 */
export interface VermouthSpecific {
  style: 'blanco' | 'rojo' | 'reserva' | 'other';
  baseWineType: 'fino' | 'manzanilla' | 'amontillado' | 'oloroso' | 'px' | 'blend';
  botanicals?: string[];
  sweetness: 'dry' | 'semi_dry' | 'semi_sweet' | 'sweet';
}

/**
 * Datos específicos de Vinagre
 */
export interface VinegarSpecific {
  grade: 'standard' | 'reserva' | 'gran_reserva';
  infusion?: 'pedro_ximenez' | 'moscatel' | null;
  acidityLevel: number;
}

/**
 * Datos específicos de Brandy
 */
export interface BrandySpecific {
  grade: 'solera' | 'solera_reserva' | 'solera_gran_reserva';
  caskType?: string[];
  distillationMethod?: string;
}

/**
 * Producto completo
 */
export interface Product {
  id: string;
  slug: string;
  category: ProductCategory;
  type: string;
  do: DOInfo;
  i18n: Record<Language, LocalizedContent>;
  technical: TechnicalData;
  service: ServiceData;
  meta: MetaData;
  relations: Relations;
  assets?: Assets;
  sherry?: SherrySpecific;
  vermouth?: VermouthSpecific;
  vinegar?: VinegarSpecific;
  brandy?: BrandySpecific;
}

/**
 * Producto con contenido localizado (para uso en UI)
 */
export interface LocalizedProduct extends Omit<Product, 'i18n'> {
  content: LocalizedContent;
  language: Language;
}
