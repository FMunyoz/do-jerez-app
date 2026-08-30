/**
 * Pantalla de Chat (Pantalla Principal)
 * 
 * Asistente conversacional experto en DO Jerez.
 * Diseñado para sommeliers y chefs en sala: legible, táctil, clara.
 */

import React, { useEffect, useRef, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ChatBubble } from '../components/ChatBubble';
import { ChatInput } from '../components/ChatInput';
import {
  useChatMessages,
  useChatLoading,
  useChatError,
  useSendMessage,
  useClearConversation,
  useChatStore,
} from '../store/chatStore';
import { useCurrentLanguage } from '../store/languageStore';
import { theme } from '../theme';
import { RootStackParamList } from '../navigation/types';
import { Language } from '../types/product';

type Props = NativeStackScreenProps<RootStackParamList, 'Chat'>;

export const ChatScreen: React.FC<Props> = ({ navigation }) => {
  const currentLanguage = useCurrentLanguage();
  const messages = useChatMessages();
  const isLoading = useChatLoading();
  const error = useChatError();
  const sendMessage = useSendMessage();
  const clearConversation = useClearConversation();
  
  const flatListRef = useRef<FlatList>(null);

  // Textos localizados de la UI
  const uiTexts = useMemo(() => getUITexts(currentLanguage), [currentLanguage]);

  // Mensaje de bienvenida al iniciar la app
  useEffect(() => {
    if (messages.length === 0) {
      // Agregar mensaje de bienvenida del asistente
      const welcomeMessage = {
        id: 'welcome',
        role: 'assistant' as const,
        content: uiTexts.welcomeMessage,
        timestamp: new Date(),
      };
      
      // Usar setTimeout para evitar actualizar el estado durante el render
      setTimeout(() => {
        useChatStore.setState({ messages: [welcomeMessage] });
      }, 100);
    }
  }, []);

  // Scroll automático al último mensaje
  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages.length]);

  const handleSend = async (message: string) => {
    await sendMessage(message, currentLanguage);
  };

  const handleClear = () => {
    clearConversation();
    // Agregar mensaje de bienvenida nuevamente
    setTimeout(() => {
      const welcomeMessage = {
        id: 'welcome-new',
        role: 'assistant' as const,
        content: uiTexts.welcomeMessage,
        timestamp: new Date(),
      };
      useChatStore.setState({ messages: [welcomeMessage] });
    }, 100);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background.primary} />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.title}>{uiTexts.title}</Text>
          <Text style={styles.subtitle}>{uiTexts.subtitle}</Text>
        </View>
        
        <View style={styles.headerRight}>
          {/* Botón de limpiar conversación */}
          {messages.length > 1 && (
            <TouchableOpacity
              style={styles.clearButton}
              onPress={handleClear}
              accessibilityRole="button"
              accessibilityLabel={uiTexts.clearButton}
            >
              <Text style={styles.clearButtonText}>🗑️</Text>
            </TouchableOpacity>
          )}
          
          {/* Botón de catálogo */}
          <TouchableOpacity
            style={styles.catalogButton}
            onPress={() => navigation.navigate('Catalog')}
            accessibilityRole="button"
            accessibilityLabel={uiTexts.catalogButton}
          >
            <Text style={styles.catalogButtonText}>📚</Text>
          </TouchableOpacity>
          
          {/* Botón de idioma */}
          <TouchableOpacity
            style={styles.languageButton}
            onPress={() => navigation.navigate('LanguageSelector')}
            accessibilityRole="button"
            accessibilityLabel={uiTexts.languageButton}
          >
            <Text style={styles.languageButtonText}>{currentLanguage.toUpperCase()}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Área de conversación */}
      <View style={styles.chatContainer}>
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ChatBubble message={item} />}
          contentContainerStyle={styles.messagesContent}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
        />
        
        {/* Indicador de "escribiendo..." */}
        {isLoading && (
          <View style={styles.loadingContainer}>
            <View style={styles.loadingBubble}>
              <ActivityIndicator size="small" color={theme.colors.primary.main} />
              <Text style={styles.loadingText}>{uiTexts.thinking}</Text>
            </View>
          </View>
        )}
        
        {/* Mensaje de error */}
        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>⚠️ {error}</Text>
          </View>
        )}
      </View>

      {/* Input de texto */}
      <ChatInput
        onSend={handleSend}
        disabled={isLoading}
        placeholder={uiTexts.inputPlaceholder}
      />
    </SafeAreaView>
  );
};

/**
 * Obtiene los textos de la UI en el idioma especificado
 */
const getUITexts = (language: Language) => {
  const texts: Record<Language, {
    title: string;
    subtitle: string;
    welcomeMessage: string;
    inputPlaceholder: string;
    thinking: string;
    clearButton: string;
    catalogButton: string;
    languageButton: string;
  }> = {
    es: {
      title: 'Asistente Jerez',
      subtitle: 'Experto en DO Jerez-Xérès-Sherry',
      welcomeMessage: 'Hola, soy tu asistente experto en vinos de Jerez, brandy de Jerez y vinagre de Jerez. ¿En qué puedo ayudarte?',
      inputPlaceholder: 'Pregúntame sobre vinos de Jerez...',
      thinking: 'Pensando...',
      clearButton: 'Limpiar conversación',
      catalogButton: 'Ver catálogo',
      languageButton: 'Cambiar idioma',
    },
    en: {
      title: 'Jerez Assistant',
      subtitle: 'Expert in DO Jerez-Xérès-Sherry',
      welcomeMessage: 'Hello, I am your expert assistant in Sherry wines, Brandy de Jerez, and Sherry vinegar. How can I help you?',
      inputPlaceholder: 'Ask me about Sherry wines...',
      thinking: 'Thinking...',
      clearButton: 'Clear conversation',
      catalogButton: 'View catalog',
      languageButton: 'Change language',
    },
    fr: {
      title: 'Assistant Jerez',
      subtitle: 'Expert en DO Jerez-Xérès-Sherry',
      welcomeMessage: 'Bonjour, je suis votre assistant expert en vins de Jerez, Brandy de Jerez et vinaigre de Jerez. Comment puis-je vous aider?',
      inputPlaceholder: 'Posez-moi des questions sur les vins de Jerez...',
      thinking: 'Réflexion...',
      clearButton: 'Effacer la conversation',
      catalogButton: 'Voir le catalogue',
      languageButton: 'Changer de langue',
    },
    de: {
      title: 'Jerez-Assistent',
      subtitle: 'Experte für DO Jerez-Xérès-Sherry',
      welcomeMessage: 'Hallo, ich bin Ihr Experten-Assistent für Sherry-Weine, Brandy de Jerez und Sherry-Essig. Wie kann ich Ihnen helfen?',
      inputPlaceholder: 'Fragen Sie mich über Sherry-Weine...',
      thinking: 'Denke nach...',
      clearButton: 'Gespräch löschen',
      catalogButton: 'Katalog anzeigen',
      languageButton: 'Sprache ändern',
    },
    pt: {
      title: 'Assistente Jerez',
      subtitle: 'Especialista em DO Jerez-Xérès-Sherry',
      welcomeMessage: 'Olá, sou seu assistente especialista em vinhos de Jerez, Brandy de Jerez e vinagre de Jerez. Como posso ajudá-lo?',
      inputPlaceholder: 'Pergunte-me sobre vinhos de Jerez...',
      thinking: 'Pensando...',
      clearButton: 'Limpar conversa',
      catalogButton: 'Ver catálogo',
      languageButton: 'Mudar idioma',
    },
    it: {
      title: 'Assistente Jerez',
      subtitle: 'Esperto in DO Jerez-Xérès-Sherry',
      welcomeMessage: 'Ciao, sono il tuo assistente esperto in vini di Jerez, Brandy de Jerez e aceto di Jerez. Come posso aiutarti?',
      inputPlaceholder: 'Chiedimi dei vini di Jerez...',
      thinking: 'Pensando...',
      clearButton: 'Cancella conversazione',
      catalogButton: 'Vedi catalogo',
      languageButton: 'Cambia lingua',
    },
    zh: {
      title: '赫雷斯助手',
      subtitle: 'DO赫雷斯-雪莉酒专家',
      welcomeMessage: '您好，我是您的赫雷斯葡萄酒、赫雷斯白兰地和赫雷斯醋专家助手。我能帮您什么？',
      inputPlaceholder: '问我关于赫雷斯葡萄酒的问题...',
      thinking: '思考中...',
      clearButton: '清除对话',
      catalogButton: '查看目录',
      languageButton: '更改语言',
    },
    ja: {
      title: 'ヘレスアシスタント',
      subtitle: 'DOヘレス・シェリー専門家',
      welcomeMessage: 'こんにちは、私はシェリーワイン、ブランデー・デ・ヘレス、シェリービネガーの専門アシスタントです。どのようにお手伝いできますか？',
      inputPlaceholder: 'シェリーワインについて質問してください...',
      thinking: '考え中...',
      clearButton: '会話をクリア',
      catalogButton: 'カタログを見る',
      languageButton: '言語を変更',
    },
  };

  return texts[language] || texts.es;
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
  headerLeft: {
    flex: 1,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  title: {
    ...theme.textStyles.h3,
    color: theme.colors.text.primary,
  },
  subtitle: {
    ...theme.textStyles.caption,
    color: theme.colors.text.tertiary,
    marginTop: theme.spacing.xs,
  },
  clearButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.background.tertiary,
  },
  clearButtonText: {
    fontSize: 20,
  },
  catalogButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.secondary.main,
  },
  catalogButtonText: {
    fontSize: 20,
  },
  languageButton: {
    backgroundColor: theme.colors.primary.main,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
    minWidth: 48,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  languageButtonText: {
    ...theme.textStyles.label,
    color: theme.colors.primary.contrast,
  },
  chatContainer: {
    flex: 1,
  },
  messagesContent: {
    paddingVertical: theme.spacing.lg,
    flexGrow: 1,
  },
  loadingContainer: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
  },
  loadingBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface.main,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    borderBottomLeftRadius: theme.borderRadius.sm,
    maxWidth: '80%',
    borderWidth: theme.borderWidth.thin,
    borderColor: theme.colors.border.light,
  },
  loadingText: {
    ...theme.textStyles.body,
    color: theme.colors.text.secondary,
    marginLeft: theme.spacing.sm,
  },
  errorContainer: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
  },
  errorText: {
    ...theme.textStyles.bodySmall,
    color: theme.colors.status.error,
    backgroundColor: theme.colors.disclaimer.background,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    borderWidth: theme.borderWidth.thin,
    borderColor: theme.colors.status.error,
  },
});
