/**
 * Pantalla de Detalle de Producto
 * 
 * Muestra la ficha completa de un producto con toda su información.
 * Incluye disclaimer para vermouth.
 */

import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { DisclaimerBox } from '../components/DisclaimerBox';
import { getProductById } from '../data/products';
import { localizeProduct, getLocalizedDisclaimer } from '../utils/localization';
import { useCurrentLanguage } from '../store/languageStore';
import { theme } from '../theme';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductDetail'>;

export const ProductDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { productId } = route.params;
  const currentLanguage = useCurrentLanguage();

  // Cargar producto
  const product = useMemo(() => {
    const rawProduct = getProductById(productId);
    if (!rawProduct) return null;
    return localizeProduct(rawProduct, currentLanguage);
  }, [productId, currentLanguage]);

  // Textos localizados de la UI
  const uiTexts = useMemo(() => {
    const texts: Record<string, Record<string, string>> = {
      es: {
        appearance: 'Aspecto Visual',
        nose: 'Nariz',
        palate: 'Boca',
        pairings: 'Maridajes',
        dishes: 'Platos Recomendados',
        techniques: 'Técnicas de Cocina',
        ingredients: 'Ingredientes',
        service: 'Servicio',
        temperature: 'Temperatura',
        glass: 'Copa',
        shelfLife: 'Conservación',
        technical: 'Datos Técnicos',
        alcohol: 'Graduación Alcohólica',
        aging: 'Crianza',
      },
      en: {
        appearance: 'Appearance',
        nose: 'Nose',
        palate: 'Palate',
        pairings: 'Pairings',
        dishes: 'Recommended Dishes',
        techniques: 'Cooking Techniques',
        ingredients: 'Ingredients',
        service: 'Service',
        temperature: 'Temperature',
        glass: 'Glass',
        shelfLife: 'Shelf Life',
        technical: 'Technical Data',
        alcohol: 'Alcohol Content',
        aging: 'Aging',
      },
      fr: {
        appearance: 'Apparence',
        nose: 'Nez',
        palate: 'Bouche',
        pairings: 'Accords',
        dishes: 'Plats Recommandés',
        techniques: 'Techniques Culinaires',
        ingredients: 'Ingrédients',
        service: 'Service',
        temperature: 'Température',
        glass: 'Verre',
        shelfLife: 'Conservation',
        technical: 'Données Techniques',
        alcohol: 'Teneur en Alcool',
        aging: 'Vieillissement',
      },
      de: {
        appearance: 'Aussehen',
        nose: 'Nase',
        palate: 'Gaumen',
        pairings: 'Kombinationen',
        dishes: 'Empfohlene Gerichte',
        techniques: 'Kochtechniken',
        ingredients: 'Zutaten',
        service: 'Service',
        temperature: 'Temperatur',
        glass: 'Glas',
        shelfLife: 'Haltbarkeit',
        technical: 'Technische Daten',
        alcohol: 'Alkoholgehalt',
        aging: 'Reifung',
      },
      pt: {
        appearance: 'Aparência',
        nose: 'Nariz',
        palate: 'Boca',
        pairings: 'Harmonizações',
        dishes: 'Pratos Recomendados',
        techniques: 'Técnicas Culinárias',
        ingredients: 'Ingredientes',
        service: 'Serviço',
        temperature: 'Temperatura',
        glass: 'Copo',
        shelfLife: 'Conservação',
        technical: 'Dados Técnicos',
        alcohol: 'Teor Alcoólico',
        aging: 'Envelhecimento',
      },
      it: {
        appearance: 'Aspetto',
        nose: 'Naso',
        palate: 'Palato',
        pairings: 'Abbinamenti',
        dishes: 'Piatti Consigliati',
        techniques: 'Tecniche Culinarie',
        ingredients: 'Ingredienti',
        service: 'Servizio',
        temperature: 'Temperatura',
        glass: 'Bicchiere',
        shelfLife: 'Conservazione',
        technical: 'Dati Tecnici',
        alcohol: 'Contenuto Alcolico',
        aging: 'Invecchiamento',
      },
      zh: {
        appearance: '外观',
        nose: '香气',
        palate: '口感',
        pairings: '搭配',
        dishes: '推荐菜肴',
        techniques: '烹饪技术',
        ingredients: '食材',
        service: '侍酒',
        temperature: '温度',
        glass: '酒杯',
        shelfLife: '保存',
        technical: '技术数据',
        alcohol: '酒精度',
        aging: '陈酿',
      },
      ja: {
        appearance: '外観',
        nose: '香り',
        palate: '味わい',
        pairings: 'ペアリング',
        dishes: 'おすすめ料理',
        techniques: '調理技術',
        ingredients: '食材',
        service: 'サービス',
        temperature: '温度',
        glass: 'グラス',
        shelfLife: '保存',
        technical: '技術データ',
        alcohol: 'アルコール度数',
        aging: '熟成',
      },
    };
    return texts[currentLanguage] || texts.es;
  }, [currentLanguage]);

  if (!product) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Product not found</Text>
      </SafeAreaView>
    );
  }

  // Obtener el producto original para el disclaimer
  const rawProduct = getProductById(productId);
  const disclaimer = rawProduct ? getLocalizedDisclaimer(rawProduct, currentLanguage) : null;
  const categoryColor = theme.colors.category[product.category];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background.primary} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Indicador de categoría */}
        <View style={[styles.categoryBar, { backgroundColor: categoryColor }]} />

        {/* Título */}
        <Text style={styles.productName}>{product.content.name}</Text>

        {/* Badge de DO */}
        {product.do.protected && (
          <View style={styles.doBadge}>
            <Text style={styles.doBadgeText}>
              {product.do.name || 'Denominación de Origen'}
            </Text>
          </View>
        )}

        {/* Disclaimer del vermouth */}
        {disclaimer && <DisclaimerBox text={disclaimer} />}

        {/* Descripción */}
        <Text style={styles.description}>{product.content.fullDescription}</Text>

        {/* Notas de cata */}
        <Section title={uiTexts.appearance}>
          <Text style={styles.bodyText}>{product.content.tastingNotes.appearance}</Text>
        </Section>

        <Section title={uiTexts.nose}>
          <Text style={styles.bodyText}>{product.content.tastingNotes.nose}</Text>
        </Section>

        <Section title={uiTexts.palate}>
          <Text style={styles.bodyText}>{product.content.tastingNotes.palate}</Text>
        </Section>

        {/* Maridajes */}
        <Section title={uiTexts.pairings}>
          <SubSection title={uiTexts.dishes}>
            {product.content.pairings.dishes.map((dish, index) => (
              <BulletPoint key={index} text={dish} />
            ))}
          </SubSection>

          <SubSection title={uiTexts.techniques}>
            {product.content.pairings.cuisineTechniques.map((technique, index) => (
              <BulletPoint key={index} text={technique} />
            ))}
          </SubSection>

          <SubSection title={uiTexts.ingredients}>
            {product.content.pairings.ingredients.map((ingredient, index) => (
              <BulletPoint key={index} text={ingredient} />
            ))}
          </SubSection>
        </Section>

        {/* Servicio */}
        <Section title={uiTexts.service}>
          <InfoRow
            label={uiTexts.temperature}
            value={`${product.service.temperature.min}-${product.service.temperature.max}°C`}
          />
          <InfoRow label={uiTexts.glass} value={product.service.glassType} />
          <InfoRow label={uiTexts.shelfLife} value={product.service.shelfLifeAfterOpening} />
          <Text style={styles.bodyText}>{product.content.serviceNotes}</Text>
        </Section>

        {/* Datos técnicos */}
        <Section title={uiTexts.technical}>
          {product.technical.alcoholContent && (
            <InfoRow
              label={uiTexts.alcohol}
              value={`${product.technical.alcoholContent.min}-${product.technical.alcoholContent.max}% vol.`}
            />
          )}
          {product.technical.minimumAging && (
            <InfoRow label={uiTexts.aging} value={product.technical.minimumAging} />
          )}
        </Section>
      </ScrollView>
    </SafeAreaView>
  );
};

// Componentes auxiliares
const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {children}
  </View>
);

const SubSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <View style={styles.subSection}>
    <Text style={styles.subSectionTitle}>{title}</Text>
    {children}
  </View>
);

const BulletPoint: React.FC<{ text: string }> = ({ text }) => (
  <View style={styles.bulletPoint}>
    <Text style={styles.bullet}>•</Text>
    <Text style={styles.bulletText}>{text}</Text>
  </View>
);

const InfoRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <View style={styles.infoRow}>
    <Text style={styles.infoLabel}>{label}:</Text>
    <Text style={styles.infoValue}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderBottomWidth: theme.borderWidth.thin,
    borderBottomColor: theme.colors.border.light,
  },
  backButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonText: {
    fontSize: theme.fonts.sizes['2xl'],
    color: theme.colors.primary.main,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: theme.spacing['3xl'],
  },
  categoryBar: {
    height: 8,
    width: '100%',
  },
  productName: {
    ...theme.textStyles.h1,
    color: theme.colors.text.primary,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.xl,
    paddingBottom: theme.spacing.md,
  },
  doBadge: {
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.primary.main,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  doBadgeText: {
    ...theme.textStyles.label,
    color: theme.colors.primary.contrast,
  },
  description: {
    ...theme.textStyles.body,
    color: theme.colors.text.primary,
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  },
  section: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    ...theme.textStyles.h3,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
  },
  subSection: {
    marginTop: theme.spacing.lg,
  },
  subSectionTitle: {
    ...theme.textStyles.h4,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.sm,
  },
  bodyText: {
    ...theme.textStyles.body,
    color: theme.colors.text.primary,
  },
  bulletPoint: {
    flexDirection: 'row',
    marginBottom: theme.spacing.sm,
  },
  bullet: {
    ...theme.textStyles.body,
    color: theme.colors.primary.main,
    marginRight: theme.spacing.sm,
  },
  bulletText: {
    ...theme.textStyles.body,
    color: theme.colors.text.primary,
    flex: 1,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: theme.spacing.sm,
  },
  infoLabel: {
    ...theme.textStyles.label,
    color: theme.colors.text.secondary,
    marginRight: theme.spacing.sm,
  },
  infoValue: {
    ...theme.textStyles.body,
    color: theme.colors.text.primary,
    flex: 1,
  },
  errorText: {
    ...theme.textStyles.body,
    color: theme.colors.status.error,
    textAlign: 'center',
    marginTop: theme.spacing.xl,
  },
});
