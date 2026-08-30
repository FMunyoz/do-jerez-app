/**
 * Sistema de diseño de la app DO Jerez
 * 
 * Exporta todos los tokens de diseño en un solo lugar.
 */

export * from './colors';
export * from './typography';
export * from './spacing';

import { colors } from './colors';
import { fontFamilies, fontSizes, fontWeights, lineHeights, textStyles } from './typography';
import { spacing, borderRadius, borderWidth, shadows, componentSpacing } from './spacing';

/**
 * Tema completo de la aplicación
 */
export const theme = {
  colors,
  fonts: {
    families: fontFamilies,
    sizes: fontSizes,
    weights: fontWeights,
    lineHeights,
  },
  textStyles,
  spacing,
  borderRadius,
  borderWidth,
  shadows,
  componentSpacing,
} as const;

export type Theme = typeof theme;
