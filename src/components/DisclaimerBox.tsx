/**
 * Componente DisclaimerBox
 * 
 * Caja de aviso para mostrar el disclaimer del vermouth.
 * Diseño destacado pero no alarmista.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../theme';

interface DisclaimerBoxProps {
  text: string;
}

export const DisclaimerBox: React.FC<DisclaimerBoxProps> = ({ text }) => {
  return (
    <View style={styles.container} accessibilityRole="alert">
      <Text style={styles.title}>ℹ️ Información importante</Text>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.disclaimer.background,
    borderWidth: theme.borderWidth.medium,
    borderColor: theme.colors.disclaimer.border,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.lg,
    marginVertical: theme.spacing.lg,
  },
  title: {
    ...theme.textStyles.label,
    color: theme.colors.disclaimer.text,
    marginBottom: theme.spacing.sm,
  },
  text: {
    ...theme.textStyles.bodySmall,
    color: theme.colors.disclaimer.text,
    lineHeight: theme.fonts.sizes.sm * theme.fonts.lineHeights.relaxed,
  },
});
