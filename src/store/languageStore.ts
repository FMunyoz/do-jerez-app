/**
 * Store de idioma usando Zustand
 * 
 * Maneja el idioma seleccionado por el usuario y persiste la selección.
 * TODO: Agregar persistencia con AsyncStorage en una iteración futura.
 */

import { create } from 'zustand';
import { Language } from '../types/product';

interface LanguageState {
  currentLanguage: Language;
  setLanguage: (language: Language) => void;
}

/**
 * Store global de idioma
 * 
 * Por defecto usa español, pero debería detectar el idioma del dispositivo
 * en una iteración futura.
 */
export const useLanguageStore = create<LanguageState>((set) => ({
  currentLanguage: 'es',
  setLanguage: (language: Language) => set({ currentLanguage: language }),
}));

/**
 * Hook para obtener el idioma actual
 */
export const useCurrentLanguage = () => useLanguageStore((state) => state.currentLanguage);

/**
 * Hook para cambiar el idioma
 */
export const useSetLanguage = () => useLanguageStore((state) => state.setLanguage);
