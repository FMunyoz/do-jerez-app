/**
 * Pantalla de Selector de Idioma
 * 
 * Permite al usuario cambiar el idioma de la aplicación.
 */

import React, { useMemo } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, StatusBar } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LanguageSelector } from '../components/LanguageSelector';
import { useCurrentLanguage, useSetLanguage } from '../store/languageStore';
import { Language } from '../types/product';
import { theme } from '../theme';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'LanguageSelector'>;

export const LanguageSelectorScreen: React.FC<Props> = ({ navigation }) => {
  const currentLanguage = useCurrentLanguage();
  const setLanguage = useSetLanguage();

  // Textos localizados de la UI
  const uiTexts = useMemo(() => {
    const texts: Record<string, Record<string, string>> = {
      es: {
        title: 'Seleccionar Idioma',
        subtitle: 'Elige el idioma de la aplicación',
      },
      en: {
        title: 'Select Language',
        subtitle: 'Choose the application language',
      },
      fr: {
        title: 'Sélectionner la Langue',
        subtitle: "Choisissez la langue de l'application",
      },
      de: {
        title: 'Sprache Auswählen',
        subtitle: 'Wählen Sie die Anwendungssprache',
      },
      pt: {
        title: 'Selecionar Idioma',
        subtitle: 'Escolha o idioma da aplicação',
      },
      it: {
        title: 'Seleziona Lingua',
        subtitle: "Scegli la lingua dell'applicazione",
      },
      zh: {
        title: '选择语言',
        subtitle: '选择应用程序语言',
      },
      ja: {
        title: '言語を選択',
        subtitle: 'アプリケーションの言語を選択',
      },
    };
    return texts[currentLanguage] || texts.es;
  }, [currentLanguage]);

  const handleSelectLanguage = (language: Language) => {
    setLanguage(language);
    // Volver a la pantalla anterior después de seleccionar
    navigation.goBack();
  };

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
        <View style={styles.headerTextContainer}>
          <Text style={styles.title}>{uiTexts.title}</Text>
          <Text style={styles.subtitle}>{uiTexts.subtitle}</Text>
        </View>
      </View>

      {/* Selector de idioma */}
      <LanguageSelector
        currentLanguage={currentLanguage}
        onSelectLanguage={handleSelectLanguage}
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
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    backgroundColor: theme.colors.background.primary,
    borderBottomWidth: theme.borderWidth.thin,
    borderBottomColor: theme.colors.border.light,
  },
  backButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.sm,
  },
  backButtonText: {
    fontSize: theme.fonts.sizes['2xl'],
    color: theme.colors.primary.main,
  },
  headerTextContainer: {
    flex: 1,
  },
  title: {
    ...theme.textStyles.h3,
    color: theme.colors.text.primary,
  },
  subtitle: {
    ...theme.textStyles.bodySmall,
    color: theme.colors.text.secondary,
    marginTop: theme.spacing.xs,
  },
});
