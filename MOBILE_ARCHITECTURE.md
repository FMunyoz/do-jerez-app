# Arquitectura de la App Móvil DO Jerez

## 📐 Decisiones de Arquitectura

### Stack Tecnológico

#### React Native + Expo SDK 57
**Decisión**: Usar Expo en lugar de React Native CLI puro.

**Justificación**:
- **Desarrollo rápido**: Expo proporciona un conjunto de APIs listas para usar
- **Una sola base de código**: Funciona en iOS y Android sin código nativo
- **OTA Updates**: Posibilidad de actualizar la app sin pasar por las tiendas
- **Expo Go**: Permite probar en dispositivos reales sin compilar
- **Ecosistema maduro**: Expo SDK 57 es estable y bien documentado

**Trade-offs**:
- ❌ Tamaño de bundle mayor que React Native puro
- ❌ Menos control sobre módulos nativos
- ✅ Pero para una app de contenido como esta, las ventajas superan las desventajas

#### TypeScript en modo estricto
**Decisión**: `strict: true` en tsconfig.json, sin uso de `any`.

**Justificación**:
- **Type safety**: Previene errores en tiempo de compilación
- **Autocompletado**: Mejor DX con IntelliSense
- **Refactoring seguro**: Los cambios de tipos se propagan automáticamente
- **Documentación implícita**: Los tipos sirven como documentación

**Implementación**:
- Tipos explícitos para todos los productos (`Product`, `LocalizedProduct`)
- Tipos para navegación (`RootStackParamList`)
- Tipos para el tema (`Theme`, `ColorPalette`)

### Navegación

#### React Navigation (Native Stack)
**Decisión**: Usar `@react-navigation/native-stack` en lugar de tabs o drawer.

**Justificación**:
- **Flujo lineal**: Catálogo → Detalle es un flujo natural de stack
- **Rendimiento**: Native Stack usa APIs nativas (mejor que JS Stack)
- **Gestos nativos**: Swipe back en iOS, back button en Android
- **Simplicidad**: Menos complejidad que un drawer o tabs

**Estructura**:
```
RootStack
├── Chat (inicial) ← PANTALLA PRINCIPAL
├── Catalog (secundaria)
├── ProductDetail (push)
└── LanguageSelector (modal-like)
```

**Alternativas consideradas**:
- ❌ **Tabs**: No tiene sentido para este flujo (no hay secciones independientes)
- ❌ **Drawer**: Demasiado complejo para 3 pantallas
- ✅ **Stack**: Perfecto para navegación jerárquica

### Estado Global

#### Zustand
**Decisión**: Usar Zustand en lugar de Context API o Redux.

**Justificación**:
- **Simplicidad**: API minimalista, fácil de entender
- **Rendimiento**: No causa re-renders innecesarios
- **Tamaño**: Solo 1KB (vs 3KB de Redux)
- **TypeScript**: Excelente soporte de tipos
- **Sin boilerplate**: No requiere providers, actions, reducers

**Uso actual**:
- `languageStore`: Maneja el idioma seleccionado
- `chatStore`: Maneja el historial de conversación con el asistente

**Futuro**:
- `favoritesStore`: Para productos favoritos
- `searchStore`: Para historial de búsquedas

**Alternativas consideradas**:
- ❌ **Context API**: Causa re-renders en toda la app al cambiar idioma
- ❌ **Redux**: Demasiado boilerplate para una app simple
- ❌ **MobX**: Más complejo que Zustand, menos popular
- ✅ **Zustand**: Balance perfecto de simplicidad y potencia

### Datos

#### JSON embebido en el bundle
**Decisión**: Importar los JSON de productos directamente con `require()`.

**Justificación**:
- **Acceso instantáneo**: No hay latencia de red
- **Offline por defecto**: Los datos están siempre disponibles
- **Simplicidad**: No requiere backend ni caché compleja
- **Versionado**: Los datos se actualizan con cada release de la app

**Implementación**:
```typescript
const fino = require('../../docs/data/products/sherry/fino.json') as Product;
```

**Trade-offs**:
- ❌ Aumenta el tamaño del bundle (~200KB para 16 productos)
- ❌ Requiere nueva versión de la app para actualizar datos
- ✅ Pero para un catálogo de 16 productos, es aceptable

**Futuro**:
- Migrar a API REST cuando haya backend
- Implementar caché con AsyncStorage
- Sincronización en background

### Internacionalización

#### Sistema i18n basado en JSON
**Decisión**: Usar el campo `i18n` de los JSON en lugar de una librería i18n.

**Justificación**:
- **Datos ya localizados**: Los JSON ya tienen todo traducido
- **Sin dependencias extra**: No necesitamos react-i18next
- **Type-safe**: Los tipos garantizan que todos los idiomas estén presentes
- **Simplicidad**: Un solo store para el idioma actual

**Implementación**:
```typescript
// Convertir Product a LocalizedProduct
const localizedProduct = localizeProduct(product, currentLanguage);
// Ahora product.content tiene solo el idioma actual
```

**Textos de UI**:
- Por ahora hardcodeados en cada pantalla (objeto `uiTexts`)
- Futuro: Extraer a archivos de traducción separados

### Estilo y Tema

#### Sistema de tokens de diseño
**Decisión**: Crear tokens de diseño (colors, typography, spacing) en lugar de estilos inline.

**Justificación**:
- **Consistencia**: Todos los componentes usan los mismos valores
- **Mantenibilidad**: Cambiar un color actualiza toda la app
- **Escalabilidad**: Fácil agregar modo oscuro o temas personalizados
- **Type-safe**: TypeScript previene errores de tipeo

**Estructura**:
```typescript
theme/
├── colors.ts      // Paleta de colores
├── typography.ts  // Fuentes, tamaños, pesos
├── spacing.ts     // Espaciados, radios, sombras
└── index.ts       // Exporta todo
```

**Uso**:
```typescript
import { theme } from '../theme';

const styles = StyleSheet.create({
  title: {
    ...theme.textStyles.h1,
    color: theme.colors.text.primary,
  },
});
```

**Alternativas consideradas**:
- ❌ **Styled Components**: Overhead de runtime, menos performante
- ❌ **Tailwind (NativeWind)**: Demasiado nuevo, menos control
- ✅ **StyleSheet + tokens**: Solución nativa, performante, type-safe

### Componentes

#### Componentes funcionales con hooks
**Decisión**: Solo componentes funcionales, sin clases.

**Justificación**:
- **Hooks**: API moderna de React
- **Menos código**: Más conciso que clases
- **Mejor composición**: Hooks personalizados reutilizables
- **Futuro**: React Server Components requieren funciones

**Patrones usados**:
- `useMemo`: Para evitar recálculos (productos filtrados, textos localizados)
- `useCallback`: Para callbacks estables (futuro)
- Custom hooks: `useCurrentLanguage`, `useSetLanguage`

#### Componentes presentacionales vs contenedores
**Decisión**: Separar lógica de presentación.

**Ejemplos**:
- **Presentacional**: `ProductCard`, `DisclaimerBox`, `LanguageSelector`, `ChatBubble`, `ChatInput`
  - Solo reciben props
  - No acceden a stores
  - Reutilizables
  
- **Contenedor**: `ChatScreen`, `CatalogScreen`, `ProductDetailScreen`
  - Acceden a stores
  - Manejan lógica de negocio
  - Componen componentes presentacionales

### Rendimiento

#### Listas virtualizadas con FlatList
**Decisión**: Usar `FlatList` en lugar de `ScrollView` para listas de productos.

**Justificación**:
- **Virtualización**: Solo renderiza items visibles
- **Memoria**: Escala a miles de items sin problemas
- **Scroll nativo**: Usa el scroll nativo del OS

**Implementación**:
```typescript
<FlatList
  data={filteredProducts}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => <ProductCard product={item} />}
/>
```

#### Memoización estratégica
**Decisión**: Usar `useMemo` para cálculos costosos.

**Casos de uso**:
- Filtrado de productos por categoría
- Localización de productos (conversión de Product a LocalizedProduct)
- Textos de UI localizados

**No usar para**:
- Cálculos triviales (más overhead que beneficio)
- Valores que cambian frecuentemente

### Accesibilidad

#### Soporte nativo de accesibilidad
**Decisión**: Usar las props de accesibilidad de React Native.

**Implementación**:
- `accessibilityRole`: Define el tipo de elemento (button, header, etc.)
- `accessibilityLabel`: Texto descriptivo para lectores de pantalla
- `accessibilityState`: Estado del elemento (selected, disabled)

**Ejemplo**:
```typescript
<TouchableOpacity
  accessibilityRole="button"
  accessibilityLabel={`${product.name}. ${product.shortDescription}`}
  accessibilityState={{ selected: isSelected }}
>
```

#### Contraste y tamaños
- **Contraste**: Todos los textos cumplen WCAG 2.1 AA
- **Área táctil**: Mínimo 44x44px (HIG de Apple)
- **Fuentes**: Tamaño base 16px, escalable

## 🔄 Flujo de Datos

### Carga de productos
```
JSON files (docs/data/products/)
  ↓ require()
products.ts (allProducts array)
  ↓ getProducts()
CatalogScreen
  ↓ localizeProducts()
LocalizedProduct[]
  ↓ FlatList
ProductCard
```

### Cambio de idioma
```
User taps language
  ↓
LanguageSelector calls onSelectLanguage
  ↓
useSetLanguage() updates store
  ↓
All screens re-render with new language
  ↓
localizeProduct() returns new content
```

### Navegación a detalle
```
User taps ProductCard
  ↓
onPress() calls navigation.navigate('ProductDetail', { productId })
  ↓
ProductDetailScreen receives productId
  ↓
getProductById(productId)
  ↓
localizeProduct(product, currentLanguage)
  ↓
Render full product details
```

## 🎯 Principios de Diseño

### 1. Mobile-first
- Diseñado para pantallas pequeñas (desde iPhone SE)
- Botones grandes para dedos (44px mínimo)
- Scroll vertical (natural en móvil)

### 2. Offline-first
- Datos embebidos en el bundle
- No requiere conexión para funcionar
- Futuro: Sincronización en background

### 3. Performance-first
- Listas virtualizadas
- Memoización estratégica
- Fuentes del sistema (sin carga)
- Imágenes optimizadas (futuro)

### 4. Accessibility-first
- Contraste WCAG 2.1 AA
- Soporte de lectores de pantalla
- Tamaños táctiles generosos
- Textos escalables

### 5. Type-safety-first
- TypeScript estricto
- Tipos explícitos
- Sin `any`
- Validación en compilación

## 🚧 Limitaciones Actuales

### 1. Sin persistencia
**Problema**: El idioma seleccionado se pierde al cerrar la app.

**Solución futura**:
```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';

// Guardar
await AsyncStorage.setItem('language', language);

// Cargar al iniciar
const savedLanguage = await AsyncStorage.getItem('language');
```

### 2. Sin imágenes reales
**Problema**: Solo se muestran colores de categoría.

**Solución futura**:
- Coordinar con @imagenes-assets para obtener imágenes
- Usar `expo-image` para carga optimizada
- Implementar caché de imágenes

### 3. Sin búsqueda
**Problema**: No hay forma de buscar productos por nombre.

**Solución futura**:
```typescript
const searchProducts = (query: string, products: Product[]) => {
  return products.filter(p => 
    p.i18n[language].name.toLowerCase().includes(query.toLowerCase())
  );
};
```

### 4. Sin backend
**Problema**: Los datos están embebidos, no se actualizan dinámicamente.

**Solución futura**:
- Integrar con @backend-api
- Implementar caché con AsyncStorage
- Sincronización en background con `expo-background-fetch`

## 📦 Dependencias Instaladas

### Producción
- `expo` (57.0.17): Framework principal
- `react` (19.2.3): Librería de UI
- `react-native` (0.86.3): Runtime móvil
- `@react-navigation/native` (^6.x): Navegación
- `@react-navigation/native-stack` (^6.x): Stack nativo
- `react-native-screens` (^3.x): Pantallas nativas
- `react-native-safe-area-context` (^4.x): Safe areas
- `zustand` (^5.x): Estado global

### Desarrollo
- `typescript` (6.0.3): Lenguaje
- `@types/react` (19.2.2): Tipos de React

### Total
~468 paquetes (incluyendo dependencias transitivas)

## 🔮 Roadmap Técnico

### Fase 1: MVP (Actual) ✅
- [x] Scaffolding del proyecto
- [x] Sistema de diseño (tokens)
- [x] Navegación básica (3 pantallas)
- [x] Carga de productos desde JSON
- [x] Selector de idioma
- [x] Disclaimer del vermouth

### Fase 2: Mejoras UX
- [ ] Imágenes reales de productos
- [ ] Persistencia del idioma (AsyncStorage)
- [ ] Búsqueda de productos
- [ ] Filtros avanzados
- [ ] Animaciones de transición

### Fase 3: Funcionalidades Avanzadas
- [x] Chat con asistente IA (pantalla principal)
- [ ] Entrada de voz para el chat
- [ ] Favoritos
- [ ] Compartir fichas
- [ ] Modo oscuro
- [ ] Onboarding

### Fase 4: Backend Integration
- [ ] API REST para productos
- [ ] Sincronización en background
- [ ] Caché inteligente
- [ ] Analytics
- [ ] Push notifications

### Fase 5: Optimización
- [ ] Code splitting
- [ ] Lazy loading de pantallas
- [ ] Optimización de imágenes
- [ ] Performance monitoring
- [ ] Error tracking (Sentry)

## 📚 Referencias

- [Expo SDK 57 Docs](https://docs.expo.dev/versions/v57.0.0/)
- [React Navigation Docs](https://reactnavigation.org/)
- [Zustand Docs](https://docs.pmnd.rs/zustand/)
- [React Native Performance](https://reactnative.dev/docs/performance)
- [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/)
- [Material Design](https://m3.material.io/)

---

**Autor**: Agente mobile-react-native  
**Fecha**: 29 de agosto de 2026  
**Versión**: 1.0
