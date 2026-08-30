/**
 * Sistema de espaciado de la app DO Jerez
 * 
 * Escala de 4px para consistencia visual.
 * Espaciados generosos para facilitar interacción con dedos
 * (sommeliers con manos ocupadas).
 */

/**
 * Unidad base de espaciado: 4px
 */
const BASE_UNIT = 4;

/**
 * Escala de espaciado
 */
export const spacing = {
  xs: BASE_UNIT * 1, // 4px
  sm: BASE_UNIT * 2, // 8px
  md: BASE_UNIT * 3, // 12px
  lg: BASE_UNIT * 4, // 16px
  xl: BASE_UNIT * 6, // 24px
  '2xl': BASE_UNIT * 8, // 32px
  '3xl': BASE_UNIT * 12, // 48px
  '4xl': BASE_UNIT * 16, // 64px
} as const;

/**
 * Espaciados específicos para componentes
 */
export const componentSpacing = {
  // Padding de contenedores
  containerPadding: spacing.lg,
  screenPadding: spacing.lg,
  cardPadding: spacing.lg,
  
  // Separación entre elementos
  sectionGap: spacing.xl,
  itemGap: spacing.md,
  
  // Botones
  buttonPaddingVertical: spacing.md,
  buttonPaddingHorizontal: spacing.xl,
  
  // Área táctil mínima (44px según HIG de Apple)
  minTouchTarget: 44,
} as const;

/**
 * Radios de borde
 */
export const borderRadius = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
} as const;

/**
 * Anchos de borde
 */
export const borderWidth = {
  thin: 1,
  medium: 2,
  thick: 3,
} as const;

/**
 * Sombras (elevación)
 */
export const shadows = {
  none: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 16,
    elevation: 8,
  },
} as const;

export type Spacing = keyof typeof spacing;
export type BorderRadius = keyof typeof borderRadius;
export type Shadow = keyof typeof shadows;
