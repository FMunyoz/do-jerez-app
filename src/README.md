# Código Fuente de la App Móvil DO Jerez

## 📁 Estructura de Carpetas

```
src/
├── components/          # Componentes reutilizables
│   ├── ProductCard.tsx         # Tarjeta de producto para el catálogo
│   ├── DisclaimerBox.tsx       # Caja de aviso para el vermouth
│   ├── LanguageSelector.tsx    # Selector de idioma
│   └── index.ts                # Exportaciones
│
├── screens/            # Pantallas de la app
│   ├── CatalogScreen.tsx           # Lista de productos con filtros
│   ├── ProductDetailScreen.tsx     # Ficha completa de producto
│   ├── LanguageSelectorScreen.tsx  # Pantalla de selección de idioma
│   └── index.ts                    # Exportaciones
│
├── navigation/         # Configuración de navegación
│   ├── RootNavigator.tsx   # Navegador principal (Stack)
│   └── types.ts            # Tipos de navegación
│
├── theme/             # Sistema de diseño
│   ├── colors.ts       # Paleta de colores
│   ├── typography.ts   # Fuentes, tamaños, pesos
│   ├── spacing.ts      # Espaciados, radios, sombras
│   └── index.ts        # Exporta todo el tema
│
├── store/             # Estado global (Zustand)
│   └── languageStore.ts    # Store del idioma seleccionado
│
├── types/             # Tipos TypeScript
│   └── product.ts      # Tipos de productos y contenido localizado
│
├── utils/             # Utilidades
│   └── localization.ts # Funciones de localización
│
└── data/              # Carga de datos
    └── products.ts     # Importa y expone los productos desde JSON
```

## 🧩 Componentes

### ProductCard
Tarjeta de producto para mostrar en el catálogo.

**Props**:
- `product: LocalizedProduct` - Producto localizado
- `onPress: () => void` - Callback al tocar la tarjeta
- `style?: ViewStyle` - Estilos adicionales

**Características**:
- Indicador de categoría (barra de color)
- Badge "DO" para productos con Denominación de Origen
- Área táctil mínima 44px
- Accesibilidad completa

### DisclaimerBox
Caja de aviso para mostrar el disclaimer del vermouth.

**Props**:
- `text: string` - Texto del disclaimer

**Características**:
- Fondo amarillo pálido
- Borde dorado
- Icono de información
- Diseño destacado pero no alarmista

### LanguageSelector
Lista de idiomas con indicador visual del seleccionado.

**Props**:
- `currentLanguage: Language` - Idioma actual
- `onSelectLanguage: (language: Language) => void` - Callback al seleccionar

**Características**:
- 8 idiomas soportados
- Indicador visual (checkmark)
- Botones grandes (44px mínimo)
- Scroll vertical

## 📱 Pantallas

### CatalogScreen
Lista de productos con filtros por categoría.

**Características**:
- FlatList virtualizada (rendimiento óptimo)
- Filtros por categoría (Todos, Sherry, Vermouth, Vinagre)
- Contador de productos
- Botón de idioma en header
- Navegación a detalle

### ProductDetailScreen
Ficha completa de un producto.

**Parámetros de navegación**:
- `productId: string` - ID del producto a mostrar

**Características**:
- Notas de cata (aspecto, nariz, boca)
- Maridajes (platos, técnicas, ingredientes)
- Información de servicio
- Datos técnicos
- Disclaimer del vermouth (si aplica)
- Scroll vertical

### LanguageSelectorScreen
Pantalla de selección de idioma.

**Características**:
- Lista de 8 idiomas
- Indicador visual del idioma actual
- Vuelve automáticamente al catálogo tras seleccionar
- Actualiza toda la UI al cambiar idioma

## 🎨 Sistema de Diseño

### Colores (`theme/colors.ts`)

**Paleta principal**:
- `primary.main`: `#8B6914` (Oro viejo)
- `secondary.main`: `#4A3728` (Marrón bodega)
- `background.secondary`: `#F8F6F3` (Beige claro)

**Colores por categoría**:
- `category.sherry`: `#8B6914` (Oro)
- `category.vermouth`: `#8B2E2E` (Rojo vino)
- `category.vinegar`: `#5D460D` (Marrón oscuro)

**Disclaimer del vermouth**:
- `disclaimer.background`: `#FFF9E6` (Amarillo pálido)
- `disclaimer.border`: `#B8941F` (Oro)

### Tipografía (`theme/typography.ts`)

**Fuentes**:
- iOS: San Francisco (System)
- Android: Roboto

**Tamaños**:
- Base: 16px (lectura cómoda)
- Escala: Ratio 1.25 (jerarquía clara)

**Estilos predefinidos**:
- `h1`, `h2`, `h3`, `h4` - Títulos
- `body`, `bodyLarge`, `bodySmall` - Cuerpo
- `caption`, `label` - Texto de apoyo
- `button`, `buttonLarge` - Botones

### Espaciado (`theme/spacing.ts`)

**Sistema de 4px**:
- `xs`: 4px
- `sm`: 8px
- `md`: 12px
- `lg`: 16px
- `xl`: 24px
- `2xl`: 32px
- `3xl`: 48px

**Radios de borde**:
- `sm`: 4px
- `md`: 8px
- `lg`: 12px
- `xl`: 16px

**Sombras**:
- `sm`, `md`, `lg`, `xl` - Elevaciones

## 🗄️ Estado Global

### languageStore (`store/languageStore.ts`)

**Estado**:
```typescript
{
  currentLanguage: Language; // 'es' | 'en' | 'fr' | ...
}
```

**Acciones**:
- `setLanguage(language: Language)` - Cambia el idioma

**Hooks**:
- `useCurrentLanguage()` - Obtiene el idioma actual
- `useSetLanguage()` - Obtiene la función para cambiar idioma

**Uso**:
```typescript
const currentLanguage = useCurrentLanguage();
const setLanguage = useSetLanguage();

setLanguage('en'); // Cambia a inglés
```

## 📊 Datos

### products.ts (`data/products.ts`)

**Funciones**:
- `getProducts()` - Obtiene todos los productos
- `getProductById(id)` - Obtiene un producto por ID
- `getProductBySlug(slug)` - Obtiene un producto por slug
- `getProductsByCategory(category)` - Filtra por categoría
- `getCategories()` - Obtiene las categorías únicas

**Datos**:
- 12 vinos de Jerez
- 1 Vermouth de Jerez
- 3 Vinagres de Jerez

## 🌍 Localización

### localization.ts (`utils/localization.ts`)

**Funciones**:
- `localizeProduct(product, language)` - Convierte Product a LocalizedProduct
- `localizeProducts(products, language)` - Localiza múltiples productos
- `getLocalizedDisclaimer(product, language)` - Obtiene el disclaimer localizado
- `getCategoryName(category, language)` - Obtiene el nombre de categoría localizado

**Constantes**:
- `languageNames` - Nombres de idiomas en su propio idioma
- `categoryNames` - Nombres de categorías en 8 idiomas

## 🔀 Navegación

### RootNavigator (`navigation/RootNavigator.tsx`)

**Stack**:
```
RootStack
├── Catalog (inicial)
├── ProductDetail (push)
└── LanguageSelector (push)
```

**Tipo de navegación**: Native Stack (usa APIs nativas)

**Animaciones**: Slide from right (nativo)

## 📝 Tipos TypeScript

### product.ts (`types/product.ts`)

**Tipos principales**:
- `Language` - Idiomas soportados
- `ProductCategory` - Categorías de productos
- `Product` - Producto completo con todos los idiomas
- `LocalizedProduct` - Producto con contenido en un solo idioma
- `LocalizedContent` - Contenido localizado de un producto

**Tipos específicos**:
- `SherrySpecific` - Datos específicos de sherry
- `VermouthSpecific` - Datos específicos de vermouth
- `VinegarSpecific` - Datos específicos de vinagre
- `BrandySpecific` - Datos específicos de brandy

## 🎯 Convenciones de Código

### Nombres de archivos
- Componentes: PascalCase (ej: `ProductCard.tsx`)
- Utilidades: camelCase (ej: `localization.ts`)
- Tipos: camelCase (ej: `product.ts`)
- Stores: camelCase + "Store" (ej: `languageStore.ts`)

### Nombres de variables
- Componentes: PascalCase
- Funciones: camelCase
- Constantes: camelCase o UPPER_SNAKE_CASE
- Tipos: PascalCase

### Imports
- React primero
- Librerías externas
- Imports locales (relativos)
- Tipos al final

### Comentarios
- JSDoc para funciones públicas
- Comentarios inline para lógica compleja
- TODO para tareas pendientes

## 🚀 Cómo Agregar...

### Un nuevo componente
1. Crear archivo en `src/components/`
2. Definir props con TypeScript
3. Usar estilos del tema
4. Agregar accesibilidad
5. Exportar en `index.ts`

### Una nueva pantalla
1. Crear archivo en `src/screens/`
2. Agregar tipo en `navigation/types.ts`
3. Registrar en `RootNavigator.tsx`
4. Exportar en `index.ts`

### Un nuevo idioma
1. Agregar código a tipo `Language`
2. Agregar traducciones en JSON de productos
3. Agregar nombre en `languageNames`
4. Agregar categorías en `categoryNames`

### Un nuevo producto
1. Crear JSON en `docs/data/products/`
2. Importar en `src/data/products.ts`
3. Agregar a array `allProducts`

## 🐛 Debugging

### Ver logs
```bash
# En la terminal donde corre npm start
# Los logs aparecen automáticamente
```

### Inspeccionar con React DevTools
```bash
# Instalar React DevTools
npm install -g react-devtools

# Ejecutar
react-devtools
```

### Ver errores de TypeScript
```bash
npx tsc --noEmit
```

## 📚 Recursos

- [Expo SDK 57 Docs](https://docs.expo.dev/versions/v57.0.0/)
- [React Navigation](https://reactnavigation.org/)
- [Zustand](https://docs.pmnd.rs/zustand/)
- [React Native](https://reactnative.dev/)

---

**Última actualización**: 29 de agosto de 2026
