/**
 * Componente ChatBubble
 * 
 * Burbuja de mensaje de chat (usuario o asistente).
 * Diseñado para alta legibilidad en condiciones de poca luz.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ChatMessage } from '../store/chatStore';
import { theme } from '../theme';

interface ChatBubbleProps {
  message: ChatMessage;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ message }) => {
  const isUser = message.role === 'user';

  return (
    <View style={[styles.container, isUser ? styles.userContainer : styles.assistantContainer]}>
      <View style={[styles.bubble, isUser ? styles.userBubble : styles.assistantBubble]}>
        <Text style={[styles.text, isUser ? styles.userText : styles.assistantText]}>
          {message.content}
        </Text>
        
        {/* Mostrar fuentes si las hay (solo para mensajes del asistente) */}
        {!isUser && message.sources && message.sources.length > 0 && (
          <View style={styles.sourcesContainer}>
            <Text style={styles.sourcesLabel}>Fuentes:</Text>
            {message.sources.map((source, index) => (
              <Text key={index} style={styles.sourceText}>
                • {source}
              </Text>
            ))}
          </View>
        )}
      </View>
      
      {/* Timestamp */}
      <Text style={[styles.timestamp, isUser ? styles.userTimestamp : styles.assistantTimestamp]}>
        {formatTime(message.timestamp)}
      </Text>
    </View>
  );
};

/**
 * Formatea la hora del mensaje
 */
const formatTime = (date: Date): string => {
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
  },
  userContainer: {
    alignItems: 'flex-end',
  },
  assistantContainer: {
    alignItems: 'flex-start',
  },
  bubble: {
    maxWidth: '80%',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    ...theme.shadows.sm,
  },
  userBubble: {
    backgroundColor: theme.colors.primary.main,
    borderBottomRightRadius: theme.borderRadius.sm,
  },
  assistantBubble: {
    backgroundColor: theme.colors.surface.main,
    borderBottomLeftRadius: theme.borderRadius.sm,
    borderWidth: theme.borderWidth.thin,
    borderColor: theme.colors.border.light,
  },
  text: {
    ...theme.textStyles.body,
    lineHeight: theme.fonts.sizes.base * 1.6, // Más espacio para legibilidad
  },
  userText: {
    color: theme.colors.primary.contrast,
  },
  assistantText: {
    color: theme.colors.text.primary,
  },
  sourcesContainer: {
    marginTop: theme.spacing.md,
    paddingTop: theme.spacing.md,
    borderTopWidth: theme.borderWidth.thin,
    borderTopColor: theme.colors.border.light,
  },
  sourcesLabel: {
    ...theme.textStyles.caption,
    color: theme.colors.text.tertiary,
    fontWeight: theme.fonts.weights.semibold,
    marginBottom: theme.spacing.xs,
  },
  sourceText: {
    ...theme.textStyles.caption,
    color: theme.colors.text.secondary,
    marginTop: theme.spacing.xs,
  },
  timestamp: {
    ...theme.textStyles.caption,
    marginTop: theme.spacing.xs,
  },
  userTimestamp: {
    color: theme.colors.text.tertiary,
    textAlign: 'right',
  },
  assistantTimestamp: {
    color: theme.colors.text.tertiary,
    textAlign: 'left',
  },
});
