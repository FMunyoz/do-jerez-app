/**
 * Sistema de colores de la app DO Jerez
 * 
 * Paleta inspirada en los tonos de los vinos de Jerez y las bodegas tradicionales.
 * Diseñada para legibilidad en condiciones de poca luz (uso en sala de restaurante).
 * Cumple con WCAG 2.1 AA para contraste de texto.
 */

export const colors = {
  // Colores primarios - inspirados en tonos de vino de Jerez
  primary: {
    main: '#8B6914', // Oro viejo (tono amontillado)
    light: '#B8941F',
    dark: '#5D460D',
    contrast: '#FFFFFF',
  },

  // Colores secundarios - tonos complementarios
  secondary: {
    main: '#4A3728', // Marrón bodega
    light: '#6B5342',
    dark: '#2D211A',
    contrast: '#FFFFFF',
  },

  // Colores de fondo
  background: {
    primary: '#FFFFFF',
    secondary: '#F8F6F3', // Beige muy claro (papel envejecido)
    tertiary: '#F0EDE7',
    dark: '#1A1614', // Para modo oscuro futuro
  },

  // Colores de texto
  text: {
    primary: '#1A1614', // Negro cálido
    secondary: '#4A3728',
    tertiary: '#6B5342',
    disabled: '#A39B92',
    inverse: '#FFFFFF',
  },

  // Colores de superficie (cards, modals)
  surface: {
    main: '#FFFFFF',
    elevated: '#FFFFFF',
    overlay: 'rgba(26, 22, 20, 0.6)',
  },

  // Colores de estado
  status: {
    success: '#2D5016', // Verde oliva oscuro
    warning: '#B8941F', // Oro
    error: '#8B2E2E', // Rojo vino
    info: '#4A5D6B', // Azul grisáceo
  },

  // Colores de borde
  border: {
    light: '#E5E0D8',
    main: '#C9C1B5',
    dark: '#A39B92',
  },

  // Colores específicos para categorías de producto
  category: {
    sherry: '#8B6914', // Oro
    vermouth: '#8B2E2E', // Rojo vino
    vinegar: '#5D460D', // Marrón oscuro
    brandy: '#B8941F', // Oro claro
  },

  // Color especial para disclaimer del vermouth
  disclaimer: {
    background: '#FFF9E6', // Amarillo muy pálido
    border: '#B8941F', // Oro
    text: '#5D460D', // Marrón oscuro
  },
} as const;

export type ColorPalette = typeof colors;
