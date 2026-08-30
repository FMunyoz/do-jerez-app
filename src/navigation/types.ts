/**
 * Tipos de navegación
 * 
 * Define los parámetros de cada pantalla en el stack de navegación.
 */

export type RootStackParamList = {
  Chat: undefined;
  Catalog: undefined;
  ProductDetail: { productId: string };
  LanguageSelector: undefined;
};
