/**
 * Store de chat usando Zustand
 * 
 * Maneja el historial de conversación con el asistente de Jerez.
 * TODO: Agregar persistencia con AsyncStorage en una iteración futura.
 */

import { create } from 'zustand';
import { Language } from '../types/product';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  sources?: string[];
}

interface ChatState {
  messages: ChatMessage[];
  isLoading: boolean;
  error: string | null;
  addMessage: (message: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearConversation: () => void;
  sendMessage: (message: string, language: Language) => Promise<void>;
}

/**
 * Store global de chat
 */
export const useChatStore = create<ChatState>((set, get) => ({
  messages: [],
  isLoading: false,
  error: null,

  addMessage: (message) => {
    const newMessage: ChatMessage = {
      ...message,
      id: `${Date.now()}-${Math.random()}`,
      timestamp: new Date(),
    };
    set((state) => ({
      messages: [...state.messages, newMessage],
    }));
  },

  setLoading: (loading) => set({ isLoading: loading }),

  setError: (error) => set({ error }),

  clearConversation: () => set({ messages: [], error: null }),

  sendMessage: async (message: string, language: Language) => {
    const state = get();
    
    // Agregar mensaje del usuario
    state.addMessage({
      role: 'user',
      content: message,
    });

    // Iniciar loading
    state.setLoading(true);
    state.setError(null);

    try {
      // TODO: Reemplazar con la URL real del backend cuando esté desplegado
      const API_URL = __DEV__ 
        ? 'http://localhost:3000/api/chat'
        : 'https://api.dojerez.app/api/chat';

      // Preparar historial de conversación (últimos 20 mensajes)
      const conversationHistory = state.messages
        .slice(-20)
        .map((msg) => ({
          role: msg.role,
          content: msg.content,
        }));

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message,
          language,
          conversationHistory,
        }),
        // Timeout de 60 segundos
        signal: AbortSignal.timeout(60000),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP ${response.status}`);
      }

      const data = await response.json();

      // Agregar respuesta del asistente
      state.addMessage({
        role: 'assistant',
        content: data.response,
        sources: data.sources,
      });
    } catch (error) {
      console.error('Error sending message:', error);
      
      let errorMessage = 'Error al enviar el mensaje';
      
      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          errorMessage = 'La solicitud tardó demasiado tiempo';
        } else if (error.message.includes('Network')) {
          errorMessage = 'Error de conexión. Verifica tu internet.';
        } else {
          errorMessage = error.message;
        }
      }
      
      state.setError(errorMessage);
    } finally {
      state.setLoading(false);
    }
  },
}));

/**
 * Hooks para acceder al store
 */
export const useChatMessages = () => useChatStore((state) => state.messages);
export const useChatLoading = () => useChatStore((state) => state.isLoading);
export const useChatError = () => useChatStore((state) => state.error);
export const useSendMessage = () => useChatStore((state) => state.sendMessage);
export const useClearConversation = () => useChatStore((state) => state.clearConversation);
