/**
 * Carga de datos de productos
 * 
 * Lee los archivos JSON de productos desde docs/data/products/
 * y los expone para uso en la app.
 * 
 * NOTA: En esta versión inicial, los productos se importan estáticamente.
 * En una iteración futura, se podrían cargar dinámicamente o desde una API.
 */

import { Product } from '../types/product';

/**
 * Importación estática de productos
 * 
 * Usamos require() porque los JSON están fuera de src/
 * y necesitamos que se incluyan en el bundle de la app.
 */

// Sherry wines
const fino = require('../../docs/data/products/sherry/fino.json') as Product;
const manzanilla = require('../../docs/data/products/sherry/manzanilla.json') as Product;
const amontillado = require('../../docs/data/products/sherry/amontillado.json') as Product;
const oloroso = require('../../docs/data/products/sherry/oloroso.json') as Product;
const paloCortado = require('../../docs/data/products/sherry/palo-cortado.json') as Product;
const pedroXimenez = require('../../docs/data/products/sherry/pedro-ximenez.json') as Product;
const moscatel = require('../../docs/data/products/sherry/moscatel.json') as Product;
const cream = require('../../docs/data/products/sherry/cream.json') as Product;
const medium = require('../../docs/data/products/sherry/medium.json') as Product;
const paleCream = require('../../docs/data/products/sherry/pale-cream.json') as Product;
const vos = require('../../docs/data/products/sherry/vos.json') as Product;
const vors = require('../../docs/data/products/sherry/vors.json') as Product;

// Vermouth
const vermouthJerez = require('../../docs/data/products/vermouth/vermouth-jerez.json') as Product;

// Vinegar
const vinagreJerez = require('../../docs/data/products/vinegar/vinagre-jerez.json') as Product;
const vinagreReserva = require('../../docs/data/products/vinegar/vinagre-jerez-reserva.json') as Product;
const vinagreGranReserva = require('../../docs/data/products/vinegar/vinagre-jerez-gran-reserva.json') as Product;

/**
 * Array de todos los productos disponibles
 */
export const allProducts: Product[] = [
  // Sherry (12 productos)
  fino,
  manzanilla,
  amontillado,
  oloroso,
  paloCortado,
  pedroXimenez,
  moscatel,
  cream,
  medium,
  paleCream,
  vos,
  vors,
  // Vermouth (1 producto)
  vermouthJerez,
  // Vinegar (3 productos)
  vinagreJerez,
  vinagreReserva,
  vinagreGranReserva,
];

/**
 * Obtiene todos los productos
 */
export const getProducts = (): Product[] => {
  return allProducts;
};

/**
 * Obtiene un producto por su ID
 */
export const getProductById = (id: string): Product | undefined => {
  return allProducts.find((product) => product.id === id);
};

/**
 * Obtiene un producto por su slug
 */
export const getProductBySlug = (slug: string): Product | undefined => {
  return allProducts.find((product) => product.slug === slug);
};

/**
 * Filtra productos por categoría
 */
export const getProductsByCategory = (category: Product['category']): Product[] => {
  return allProducts.filter((product) => product.category === category);
};

/**
 * Obtiene las categorías únicas disponibles
 */
export const getCategories = (): Product['category'][] => {
  const categories = new Set(allProducts.map((product) => product.category));
  return Array.from(categories);
};
