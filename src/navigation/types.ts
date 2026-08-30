/**
 * Tipos de navegación
 * 
 * Define los parámetros de cada pantalla en el stack de navegación.
 */

export type RootStackParamList = {
  Catalog: undefined;
  ProductDetail: { productId: string };
  LanguageSelector: undefined;
};
