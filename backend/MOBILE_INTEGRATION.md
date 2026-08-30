# Integración del Backend con la App Móvil

Guía para el equipo de `@mobile-react-native` sobre cómo integrar el backend de chat en la app.

## 🎯 Objetivo

Conectar la app móvil React Native con el backend para usar el asistente conversacional con Claude AI.

## 📋 Requisitos previos

- Backend corriendo en desarrollo: `http://localhost:3000`
- Backend en producción: `https://tu-dominio.com` (cuando esté desplegado)

## 🔧 Setup inicial

### 1. Instalar dependencias (si es necesario)

La app ya tiene `fetch` disponible en React Native, no se necesitan dependencias adicionales.

### 2. Crear archivo de configuración

```typescript
// src/config/api.ts
const DEV_API_URL = 'http://localhost:3000';
const PROD_API_URL = 'https://tu-dominio.com'; // Actualizar cuando esté desplegado

export const API_CONFIG = {
  baseURL: __DEV__ ? DEV_API_URL : PROD_API_URL,
  endpoints: {
    chat: '/api/chat',
    health: '/health',
    content: '/api/content'
  },
  timeout: 30000, // 30 segundos
};

export default API_CONFIG;
```

### 3. Crear tipos TypeScript

```typescript
// src/types/chat.ts
export type Language = 'es' | 'en' | 'fr' | 'de' | 'pt' | 'it' | 'zh' | 'ja';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp?: Date;
  sources?: string[];
}

export interface ChatRequest {
  message: string;
  language: Language;
  conversationHistory?: Array<{
    role: 'user' | 'assistant';
    content: string;
  }>;
}

export interface ChatResponse {
  response: string;
  sources?: string[];
  language: Language;
}

export interface ChatError {
  error: string;
  message: string;
}
```

## 🚀 Implementación del servicio de chat

### Opción 1: Servicio simple

```typescript
// src/services/chatService.ts
import API_CONFIG from '../config/api';
import { ChatRequest, ChatResponse, ChatMessage, Language } from '../types/chat';

export class ChatService {
  private baseURL: string;

  constructor() {
    this.baseURL = API_CONFIG.baseURL;
  }

  /**
   * Enviar mensaje al asistente
   */
  async sendMessage(
    message: string,
    language: Language,
    conversationHistory: ChatMessage[] = []
  ): Promise<ChatResponse> {
    const url = `${this.baseURL}${API_CONFIG.endpoints.chat}`;

    // Convertir historial al formato esperado por el backend
    const history = conversationHistory.map(msg => ({
      role: msg.role,
      content: msg.content
    }));

    const request: ChatRequest = {
      message,
      language,
      conversationHistory: history
    };

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
        signal: AbortSignal.timeout(API_CONFIG.timeout)
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to send message');
      }

      const data: ChatResponse = await response.json();
      return data;
    } catch (error) {
      console.error('ChatService error:', error);
      throw error;
    }
  }

  /**
   * Verificar que el backend está disponible
   */
  async checkHealth(): Promise<boolean> {
    const url = `${this.baseURL}${API_CONFIG.endpoints.health}`;

    try {
      const response = await fetch(url, {
        method: 'GET',
        signal: AbortSignal.timeout(5000)
      });

      return response.ok;
    } catch (error) {
      console.error('Health check failed:', error);
      return false;
    }
  }
}

// Exportar instancia singleton
export const chatService = new ChatService();
```

### Opción 2: Con React Query (recomendado)

```typescript
// src/hooks/useChat.ts
import { useMutation, useQuery } from '@tanstack/react-query';
import { chatService } from '../services/chatService';
import { ChatMessage, Language } from '../types/chat';

export function useChat(language: Language) {
  const sendMessageMutation = useMutation({
    mutationFn: async ({
      message,
      history
    }: {
      message: string;
      history: ChatMessage[];
    }) => {
      return chatService.sendMessage(message, language, history);
    },
    onError: (error) => {
      console.error('Error sending message:', error);
    }
  });

  return {
    sendMessage: sendMessageMutation.mutate,
    isLoading: sendMessageMutation.isPending,
    error: sendMessageMutation.error,
    data: sendMessageMutation.data
  };
}

export function useHealthCheck() {
  return useQuery({
    queryKey: ['health'],
    queryFn: () => chatService.checkHealth(),
    refetchInterval: 60000, // Check every minute
    retry: 3
  });
}
```

## 💬 Implementación de la UI de chat

### Store de Zustand para el chat

```typescript
// src/stores/chatStore.ts
import { create } from 'zustand';
import { ChatMessage, Language } from '../types/chat';
import { chatService } from '../services/chatService';

interface ChatState {
  messages: ChatMessage[];
  language: Language;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  sendMessage: (message: string) => Promise<void>;
  setLanguage: (language: Language) => void;
  clearMessages: () => void;
  clearError: () => void;
}

export const useChatStore = create<ChatState>((set, get) => ({
  messages: [],
  language: 'es',
  isLoading: false,
  error: null,

  sendMessage: async (message: string) => {
    const { messages, language } = get();
    
    // Añadir mensaje del usuario
    const userMessage: ChatMessage = {
      role: 'user',
      content: message,
      timestamp: new Date()
    };
    
    set({ 
      messages: [...messages, userMessage],
      isLoading: true,
      error: null
    });

    try {
      // Llamar al backend
      const response = await chatService.sendMessage(
        message,
        language,
        messages
      );

      // Añadir respuesta del asistente
      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: response.response,
        timestamp: new Date(),
        sources: response.sources
      };

      set(state => ({
        messages: [...state.messages, assistantMessage],
        isLoading: false
      }));
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  },

  setLanguage: (language: Language) => set({ language }),
  
  clearMessages: () => set({ messages: [] }),
  
  clearError: () => set({ error: null })
}));
```

### Componente de chat

```typescript
// src/screens/ChatScreen.tsx
import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator
} from 'react-native';
import { useChatStore } from '../stores/chatStore';

export default function ChatScreen() {
  const {
    messages,
    isLoading,
    error,
    sendMessage,
    clearError
  } = useChatStore();

  const [inputText, setInputText] = React.useState('');
  const flatListRef = useRef<FlatList>(null);

  // Auto-scroll al último mensaje
  useEffect(() => {
    if (messages.length > 0) {
      flatListRef.current?.scrollToEnd({ animated: true });
    }
  }, [messages]);

  const handleSend = async () => {
    if (!inputText.trim() || isLoading) return;

    const message = inputText.trim();
    setInputText('');
    
    await sendMessage(message);
  };

  const renderMessage = ({ item }: { item: ChatMessage }) => (
    <View
      style={[
        styles.messageBubble,
        item.role === 'user' ? styles.userBubble : styles.assistantBubble
      ]}
    >
      <Text style={styles.messageText}>{item.content}</Text>
      
      {item.sources && item.sources.length > 0 && (
        <View style={styles.sourcesContainer}>
          <Text style={styles.sourcesTitle}>Fuentes:</Text>
          {item.sources.map((source, index) => (
            <Text key={index} style={styles.sourceText}>
              • {source}
            </Text>
          ))}
        </View>
      )}
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={90}
    >
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={styles.messagesList}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
      />

      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity onPress={clearError}>
            <Text style={styles.errorDismiss}>Cerrar</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Pregunta sobre vinos de Jerez..."
          multiline
          maxLength={500}
          editable={!isLoading}
        />
        
        <TouchableOpacity
          style={[styles.sendButton, isLoading && styles.sendButtonDisabled]}
          onPress={handleSend}
          disabled={isLoading || !inputText.trim()}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.sendButtonText}>Enviar</Text>
          )}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  messagesList: {
    padding: 16,
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 16,
    marginBottom: 12,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: '#007AFF',
  },
  assistantBubble: {
    alignSelf: 'flex-start',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  sourcesContainer: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  sourcesTitle: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
    color: '#666',
  },
  sourceText: {
    fontSize: 11,
    color: '#888',
    marginBottom: 2,
  },
  errorContainer: {
    backgroundColor: '#ffebee',
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  errorText: {
    color: '#c62828',
    flex: 1,
  },
  errorDismiss: {
    color: '#c62828',
    fontWeight: '600',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  input: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    maxHeight: 100,
  },
  sendButton: {
    backgroundColor: '#007AFF',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 10,
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: '#ccc',
  },
  sendButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
});
```

## 🧪 Testing de la integración

### 1. Verificar conectividad

```typescript
// src/screens/DebugScreen.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, Button } from 'react-native';
import { chatService } from '../services/chatService';

export default function DebugScreen() {
  const [healthStatus, setHealthStatus] = useState<boolean | null>(null);

  const checkHealth = async () => {
    const isHealthy = await chatService.checkHealth();
    setHealthStatus(isHealthy);
  };

  useEffect(() => {
    checkHealth();
  }, []);

  return (
    <View style={{ padding: 20 }}>
      <Text>Backend Health: {healthStatus === null ? 'Checking...' : healthStatus ? '✅ OK' : '❌ Error'}</Text>
      <Button title="Check Again" onPress={checkHealth} />
    </View>
  );
}
```

### 2. Casos de prueba

```typescript
// Pruebas manuales a realizar:

// 1. Pregunta simple en español
"¿Qué es un vino Fino?"

// 2. Pregunta sobre maridaje
"¿Qué vino de Jerez va bien con jamón ibérico?"

// 3. Pregunta técnica
"¿Qué es el sistema de soleras?"

// 4. Pregunta en inglés
"What is the difference between Fino and Manzanilla?"

// 5. Pregunta sobre vermouth (caso especial)
"¿El vermouth de Jerez tiene Denominación de Origen?"
// Respuesta esperada: "No, el Vermouth de Jerez no tiene DO propia"
```

## 🐛 Manejo de errores

### Errores comunes y soluciones

```typescript
// src/utils/errorHandler.ts
export function handleChatError(error: unknown): string {
  if (error instanceof TypeError && error.message.includes('Network request failed')) {
    return 'No se pudo conectar con el servidor. Verifica tu conexión a internet.';
  }

  if (error instanceof Error) {
    if (error.message.includes('timeout')) {
      return 'La solicitud tardó demasiado. Intenta de nuevo.';
    }
    
    if (error.message.includes('429')) {
      return 'Demasiadas solicitudes. Espera un momento e intenta de nuevo.';
    }

    return error.message;
  }

  return 'Ocurrió un error inesperado. Intenta de nuevo.';
}

// Uso en el store:
catch (error) {
  set({
    isLoading: false,
    error: handleChatError(error)
  });
}
```

## 🌍 Detección de idioma

```typescript
// src/utils/languageDetector.ts
import { NativeModules, Platform } from 'react-native';
import { Language } from '../types/chat';

export function getDeviceLanguage(): Language {
  const deviceLanguage =
    Platform.OS === 'ios'
      ? NativeModules.SettingsManager.settings.AppleLocale ||
        NativeModules.SettingsManager.settings.AppleLanguages[0]
      : NativeModules.I18nManager.localeIdentifier;

  const languageCode = deviceLanguage.split('_')[0].toLowerCase();

  // Mapear a idiomas soportados
  const supportedLanguages: Language[] = ['es', 'en', 'fr', 'de', 'pt', 'it', 'zh', 'ja'];
  
  if (supportedLanguages.includes(languageCode as Language)) {
    return languageCode as Language;
  }

  // Default a español
  return 'es';
}

// Uso:
const deviceLanguage = getDeviceLanguage();
useChatStore.getState().setLanguage(deviceLanguage);
```

## 📱 Consideraciones de UX

### 1. Estados de carga

- Mostrar indicador mientras se espera respuesta
- Deshabilitar input durante la carga
- Mostrar "escribiendo..." o similar

### 2. Manejo de errores

- Mostrar mensajes de error claros
- Permitir reintentar fácilmente
- No perder el mensaje del usuario si falla

### 3. Historial

- Guardar conversación en AsyncStorage
- Permitir limpiar historial
- Limitar tamaño del historial (ej: últimos 20 mensajes)

### 4. Offline

- Detectar cuando no hay conexión
- Mostrar mensaje apropiado
- Permitir guardar mensajes para enviar después

### 5. Performance

- Limitar longitud de mensajes (500 caracteres)
- Debounce en el input si es necesario
- Lazy loading de mensajes antiguos

## 🔒 Seguridad

### ✅ Buenas prácticas

- ✅ La API key de Claude está en el backend, no en la app
- ✅ Usar HTTPS en producción
- ✅ Validar inputs antes de enviar
- ✅ No guardar información sensible en AsyncStorage sin encriptar

### ❌ Evitar

- ❌ Nunca poner la API key de Claude en el código de la app
- ❌ No enviar información personal del usuario sin consentimiento
- ❌ No confiar en validación solo del cliente

## 📊 Analytics (opcional)

```typescript
// src/utils/analytics.ts
import Analytics from '@segment/analytics-react-native';

export function trackChatMessage(message: string, language: string) {
  Analytics.track('Chat Message Sent', {
    messageLength: message.length,
    language,
    timestamp: new Date().toISOString()
  });
}

export function trackChatResponse(responseTime: number, hasError: boolean) {
  Analytics.track('Chat Response Received', {
    responseTime,
    hasError,
    timestamp: new Date().toISOString()
  });
}
```

## 🚀 Checklist de integración

- [ ] Crear archivo de configuración `src/config/api.ts`
- [ ] Crear tipos en `src/types/chat.ts`
- [ ] Implementar servicio en `src/services/chatService.ts`
- [ ] Crear store de Zustand en `src/stores/chatStore.ts`
- [ ] Implementar UI de chat en `src/screens/ChatScreen.tsx`
- [ ] Añadir manejo de errores
- [ ] Implementar detección de idioma
- [ ] Probar con backend local
- [ ] Probar casos de error (sin conexión, timeout, etc.)
- [ ] Añadir analytics (opcional)
- [ ] Actualizar URL de producción cuando esté desplegado

## 📞 Soporte

Si tienes problemas con la integración:

1. Verifica que el backend está corriendo: `curl http://localhost:3000/health`
2. Revisa los logs del backend para ver errores
3. Usa el componente de debug para verificar conectividad
4. Contacta al equipo de backend (@backend-api)

---

**Última actualización**: 2026-08-30  
**Versión**: 1.0.0  
**Para**: @mobile-react-native  
**De**: @backend-api
