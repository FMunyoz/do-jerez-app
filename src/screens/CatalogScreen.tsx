/**
 * Pantalla de Catálogo de Productos
 * 
 * Muestra todos los productos con filtros por categoría.
 * Usa FlatList para rendimiento óptimo con listas largas.
 */

import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ProductCard } from '../components/ProductCard';
import { getProducts, getCategories } from '../data/products';
import { localizeProducts, getCategoryName } from '../utils/localization';
import { useCurrentLanguage } from '../store/languageStore';
import { Product, ProductCategory } from '../types/product';
import { theme } from '../theme';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Catalog'>;

export const CatalogScreen: React.FC<Props> = ({ navigation }) => {
  const currentLanguage = useCurrentLanguage();
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>('all');

  // Cargar productos
  const allProducts = useMemo(() => getProducts(), []);
  const categories = useMemo(() => getCategories(), []);

  // Filtrar productos por categoría
  const filteredProducts = useMemo(() => {
    const products = selectedCategory === 'all'
      ? allProducts
      : allProducts.filter((p) => p.category === selectedCategory);
    
    return localizeProducts(products, currentLanguage);
  }, [allProducts, selectedCategory, currentLanguage]);

  // Textos localizados de la UI
  const uiTexts = useMemo(() => {
    const texts: Record<string, Record<string, string>> = {
      es: {
        title: 'Catálogo de Productos',
        all: 'Todos',
        productsCount: `${filteredProducts.length} producto${filteredProducts.length !== 1 ? 's' : ''}`,
      },
      en: {
        title: 'Product Catalog',
        all: 'All',
        productsCount: `${filteredProducts.length} product${filteredProducts.length !== 1 ? 's' : ''}`,
      },
      fr: {
        title: 'Catalogue de Produits',
        all: 'Tous',
        productsCount: `${filteredProducts.length} produit${filteredProducts.length !== 1 ? 's' : ''}`,
      },
      de: {
        title: 'Produktkatalog',
        all: 'Alle',
        productsCount: `${filteredProducts.length} Produkt${filteredProducts.length !== 1 ? 'e' : ''}`,
      },
      pt: {
        title: 'Catálogo de Produtos',
        all: 'Todos',
        productsCount: `${filteredProducts.length} produto${filteredProducts.length !== 1 ? 's' : ''}`,
      },
      it: {
        title: 'Catalogo Prodotti',
        all: 'Tutti',
        productsCount: `${filteredProducts.length} prodott${filteredProducts.length !== 1 ? 'i' : 'o'}`,
      },
      zh: {
        title: '产品目录',
        all: '全部',
        productsCount: `${filteredProducts.length} 个产品`,
      },
      ja: {
        title: '製品カタログ',
        all: 'すべて',
        productsCount: `${filteredProducts.length} 製品`,
      },
    };
    return texts[currentLanguage] || texts.es;
  }, [currentLanguage, filteredProducts.length]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background.primary} />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>{uiTexts.title}</Text>
        <TouchableOpacity
          style={styles.languageButton}
          onPress={() => navigation.navigate('LanguageSelector')}
          accessibilityRole="button"
          accessibilityLabel="Change language"
        >
          <Text style={styles.languageButtonText}>{currentLanguage.toUpperCase()}</Text>
        </TouchableOpacity>
      </View>

      {/* Filtros de categoría */}
      <View style={styles.filtersContainer}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={['all', ...categories]}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.filtersContent}
          renderItem={({ item }) => {
            const isSelected = item === selectedCategory;
            const label = item === 'all'
              ? uiTexts.all
              : getCategoryName(item as ProductCategory, currentLanguage);

            return (
              <TouchableOpacity
                style={[styles.filterChip, isSelected && styles.filterChipSelected]}
                onPress={() => setSelectedCategory(item as ProductCategory | 'all')}
                activeOpacity={0.7}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
              >
                <Text style={[styles.filterChipText, isSelected && styles.filterChipTextSelected]}>
                  {label}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
      </View>

      {/* Contador de productos */}
      <View style={styles.countContainer}>
        <Text style={styles.countText}>{uiTexts.productsCount}</Text>
      </View>

      {/* Lista de productos */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.secondary,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    backgroundColor: theme.colors.background.primary,
    borderBottomWidth: theme.borderWidth.thin,
    borderBottomColor: theme.colors.border.light,
  },
  title: {
    ...theme.textStyles.h2,
    color: theme.colors.text.primary,
  },
  languageButton: {
    backgroundColor: theme.colors.primary.main,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
    minWidth: 48,
    alignItems: 'center',
  },
  languageButtonText: {
    ...theme.textStyles.label,
    color: theme.colors.primary.contrast,
  },
  filtersContainer: {
    backgroundColor: theme.colors.background.primary,
    borderBottomWidth: theme.borderWidth.thin,
    borderBottomColor: theme.colors.border.light,
  },
  filtersContent: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
  },
  filterChip: {
    backgroundColor: theme.colors.background.tertiary,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.full,
    marginRight: theme.spacing.sm,
    borderWidth: theme.borderWidth.thin,
    borderColor: theme.colors.border.main,
  },
  filterChipSelected: {
    backgroundColor: theme.colors.primary.main,
    borderColor: theme.colors.primary.dark,
  },
  filterChipText: {
    ...theme.textStyles.label,
    color: theme.colors.text.secondary,
  },
  filterChipTextSelected: {
    color: theme.colors.primary.contrast,
  },
  countContainer: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
  },
  countText: {
    ...theme.textStyles.caption,
    color: theme.colors.text.tertiary,
  },
  listContent: {
    padding: theme.spacing.lg,
  },
});
