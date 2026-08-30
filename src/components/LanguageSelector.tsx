/**
 * Componente LanguageSelector
 * 
 * Selector de idioma con los 8 idiomas soportados.
 * Diseñado para ser fácil de usar con dedos (botones grandes).
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Language } from '../types/product';
import { languageNames } from '../utils/localization';
import { theme } from '../theme';

interface LanguageSelectorProps {
  currentLanguage: Language;
  onSelectLanguage: (language: Language) => void;
}

const languages: Language[] = ['es', 'en', 'fr', 'de', 'pt', 'it', 'zh', 'ja'];

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  currentLanguage,
  onSelectLanguage,
}) => {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {languages.map((language) => {
        const isSelected = language === currentLanguage;
        
        return (
          <TouchableOpacity
            key={language}
            style={[styles.languageButton, isSelected && styles.languageButtonSelected]}
            onPress={() => onSelectLanguage(language)}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
            accessibilityLabel={`Select ${languageNames[language]}`}
          >
            <Text style={[styles.languageCode, isSelected && styles.languageCodeSelected]}>
              {language.toUpperCase()}
            </Text>
            <Text style={[styles.languageName, isSelected && styles.languageNameSelected]}>
              {languageNames[language]}
            </Text>
            {isSelected && (
              <View style={styles.checkmark}>
                <Text style={styles.checkmarkText}>✓</Text>
              </View>
            )}
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: theme.spacing.lg,
  },
  languageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface.main,
    borderWidth: theme.borderWidth.thin,
    borderColor: theme.colors.border.main,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    minHeight: theme.componentSpacing.minTouchTarget,
  },
  languageButtonSelected: {
    backgroundColor: theme.colors.primary.light,
    borderColor: theme.colors.primary.main,
    borderWidth: theme.borderWidth.medium,
  },
  languageCode: {
    ...theme.textStyles.label,
    color: theme.colors.text.secondary,
    width: 40,
  },
  languageCodeSelected: {
    color: theme.colors.primary.dark,
    fontWeight: theme.fonts.weights.bold,
  },
  languageName: {
    ...theme.textStyles.body,
    color: theme.colors.text.primary,
    flex: 1,
  },
  languageNameSelected: {
    color: theme.colors.primary.dark,
    fontWeight: theme.fonts.weights.semibold,
  },
  checkmark: {
    width: 24,
    height: 24,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.primary.main,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmarkText: {
    color: theme.colors.primary.contrast,
    fontSize: theme.fonts.sizes.sm,
    fontWeight: theme.fonts.weights.bold,
  },
});
