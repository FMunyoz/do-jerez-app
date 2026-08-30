/**
 * Componente ProductCard
 * 
 * Tarjeta de producto para mostrar en el catálogo.
 * Diseñada para ser táctil (área mínima 44px) y legible.
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { LocalizedProduct } from '../types/product';
import { theme } from '../theme';

interface ProductCardProps {
  product: LocalizedProduct;
  onPress: () => void;
  style?: ViewStyle;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onPress, style }) => {
  const categoryColor = theme.colors.category[product.category];

  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={onPress}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={`${product.content.name}. ${product.content.shortDescription}`}
    >
      {/* Indicador de categoría */}
      <View style={[styles.categoryIndicator, { backgroundColor: categoryColor }]} />

      {/* Contenido */}
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={2}>
          {product.content.name}
        </Text>
        
        <Text style={styles.description} numberOfLines={3}>
          {product.content.shortDescription}
        </Text>

        {/* Badge de DO */}
        {product.do.protected && (
          <View style={styles.doBadge}>
            <Text style={styles.doBadgeText}>DO</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface.main,
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    ...theme.shadows.md,
    marginBottom: theme.spacing.md,
  },
  categoryIndicator: {
    height: 4,
    width: '100%',
  },
  content: {
    padding: theme.spacing.lg,
  },
  name: {
    ...theme.textStyles.h4,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.sm,
  },
  description: {
    ...theme.textStyles.bodySmall,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.md,
  },
  doBadge: {
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.primary.main,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.sm,
  },
  doBadgeText: {
    ...theme.textStyles.caption,
    color: theme.colors.primary.contrast,
    fontWeight: theme.fonts.weights.bold,
  },
});
