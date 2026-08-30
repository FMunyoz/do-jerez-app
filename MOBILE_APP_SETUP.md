# App Móvil DO Jerez - Instrucciones de Ejecución

## 📱 Cómo ejecutar la app en tu teléfono

### Requisitos previos

1. **Node.js** instalado (versión 18 o superior)
2. **Expo Go** instalado en tu teléfono:
   - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
   - [Android Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
3. Tu teléfono y tu computadora deben estar en la **misma red WiFi**

### Pasos para ejecutar

1. **Instalar dependencias** (si no lo has hecho ya):
   ```bash
   npm install
   ```

2. **Iniciar el servidor de desarrollo**:
   ```bash
   npm start
   ```

3. **Escanear el código QR**:
   - En iOS: Abre la app de Cámara y escanea el código QR que aparece en la terminal
   - En Android: Abre la app Expo Go y escanea el código QR desde la pestaña "Scan QR Code"

4. **Esperar a que cargue**: La app se compilará y cargará en tu teléfono (puede tardar 1-2 minutos la primera vez)

### Comandos alternativos

- **Abrir en Android**: `npm run android` (requiere Android Studio o emulador)
- **Abrir en iOS**: `npm run ios` (requiere macOS y Xcode)
- **Abrir en web**: `npm run web` (para desarrollo rápido en navegador)

### Solución de problemas

#### El código QR no funciona
- Asegúrate de que tu teléfono y computadora están en la misma red WiFi
- Intenta usar el modo "Tunnel" en lugar de "LAN" (presiona `s` en la terminal y selecciona "Tunnel")

#### La app no carga o muestra error
- Cierra Expo Go completamente y vuelve a escanear el QR
- Reinicia el servidor de desarrollo (Ctrl+C y luego `npm start`)
- Verifica que todas las dependencias estén instaladas: `npm install`

#### Error de compilación
- Limpia la caché: `npx expo start -c`
- Elimina node_modules y reinstala: `rm -rf node_modules && npm install`

## 🎯 Funcionalidades implementadas

### ✅ Pantalla de Catálogo
- Lista de 16 productos (12 sherry + 1 vermouth + 3 vinagres)
- Filtros por categoría (Todos, Vinos de Jerez, Vermouth, Vinagre)
- Tarjetas de producto con descripción corta
- Badge "DO" para productos con Denominación de Origen
- Contador de productos filtrados

### ✅ Pantalla de Detalle de Producto
- Ficha completa del producto
- Notas de cata (aspecto, nariz, boca)
- Maridajes (platos, técnicas, ingredientes)
- Información de servicio (temperatura, copa, conservación)
- Datos técnicos (graduación, crianza)
- **Disclaimer especial para vermouth** (destacado visualmente)

### ✅ Selector de Idioma
- 8 idiomas soportados: ES, EN, FR, DE, PT, IT, ZH, JA
- Interfaz táctil con botones grandes
- Indicador visual del idioma seleccionado
- Actualización inmediata de toda la UI

### ✅ Sistema de Diseño
- Paleta de colores inspirada en vinos de Jerez
- Tipografía optimizada para legibilidad
- Espaciados consistentes (sistema de 4px)
- Componentes accesibles (área táctil mínima 44px)
- Sombras y elevaciones para jerarquía visual

## 🏗️ Arquitectura del código

```
src/
├── components/          # Componentes reutilizables
│   ├── ProductCard.tsx
│   ├── DisclaimerBox.tsx
│   └── LanguageSelector.tsx
├── screens/            # Pantallas de la app
│   ├── CatalogScreen.tsx
│   ├── ProductDetailScreen.tsx
│   └── LanguageSelectorScreen.tsx
├── navigation/         # Configuración de navegación
│   ├── RootNavigator.tsx
│   └── types.ts
├── theme/             # Sistema de diseño
│   ├── colors.ts
│   ├── typography.ts
│   ├── spacing.ts
│   └── index.ts
├── store/             # Estado global (Zustand)
│   └── languageStore.ts
├── types/             # Tipos TypeScript
│   └── product.ts
├── utils/             # Utilidades
│   └── localization.ts
└── data/              # Carga de datos
    └── products.ts
```

## 🎨 Decisiones de diseño

### Paleta de colores
- **Oro viejo (#8B6914)**: Color primario, inspirado en Amontillado
- **Marrón bodega (#4A3728)**: Color secundario, evoca las bodegas tradicionales
- **Beige claro (#F8F6F3)**: Fondo secundario, papel envejecido
- **Colores por categoría**: Cada tipo de producto tiene su color distintivo

### Tipografía
- **Fuentes del sistema**: San Francisco (iOS) y Roboto (Android)
- **Escala modular**: Ratio 1.25 para jerarquía visual clara
- **Tamaño base**: 16px para lectura cómoda
- **Interlineado generoso**: 1.75 para textos largos

### Espaciado
- **Sistema de 4px**: Todos los espacios son múltiplos de 4
- **Área táctil mínima**: 44px según HIG de Apple
- **Padding generoso**: 16px en contenedores para facilitar lectura

### Navegación
- **Stack Navigation**: Flujo lineal (catálogo → detalle)
- **Headers personalizados**: Control total sobre la UI
- **Animaciones nativas**: Transiciones suaves entre pantallas

## 📊 Datos

### Productos cargados
Los productos se cargan desde `docs/data/products/` y se incluyen en el bundle de la app:
- 12 vinos de Jerez (Fino, Manzanilla, Amontillado, Oloroso, etc.)
- 1 Vermouth de Jerez (con disclaimer obligatorio)
- 3 Vinagres de Jerez (estándar, reserva, gran reserva)

### Idiomas
Cada producto tiene contenido completo en 8 idiomas:
- Español (es)
- English (en)
- Français (fr)
- Deutsch (de)
- Português (pt)
- Italiano (it)
- 中文 (zh)
- 日本語 (ja)

## 🔒 Cumplimiento de reglas del proyecto

### ✅ Vermouth sin DO
- El disclaimer del vermouth se muestra **siempre** en la pantalla de detalle
- Diseño destacado pero no alarmista (fondo amarillo pálido, borde dorado)
- Texto categórico en todos los idiomas: "NO tiene Denominación de Origen"

### ✅ Datos verificados
- Todos los datos provienen de los JSON verificados en `docs/data/`
- No se generan datos ficticios ni se improvisan contenidos

### ✅ Sin imágenes generadas por IA
- Por ahora se usan placeholders (colores de categoría)
- Las imágenes reales se agregarán en una iteración futura

### ✅ TypeScript estricto
- Modo `strict: true` en tsconfig.json
- Todos los tipos definidos explícitamente
- Sin uso de `any` (salvo en Platform.select que es necesario)

## 🚀 Próximas iteraciones

### Pendiente para MVP
- [ ] Imágenes reales de productos (coordinar con @imagenes-assets)
- [ ] Persistencia del idioma seleccionado (AsyncStorage)
- [ ] Soporte offline básico (caché de productos)
- [ ] Pantalla de chat con asistente IA (coordinar con @ia-conversacional-rag)
- [ ] Búsqueda de productos por nombre
- [ ] Filtros avanzados (por tipo de crianza, graduación, etc.)

### Mejoras futuras
- [ ] Modo oscuro (para uso nocturno en restaurantes)
- [ ] Favoritos (marcar productos para acceso rápido)
- [ ] Compartir fichas de producto
- [ ] Integración con backend API
- [ ] Notificaciones push (nuevos productos, actualizaciones)
- [ ] Onboarding para nuevos usuarios

## 📝 Notas técnicas

### Rendimiento
- **FlatList** para listas virtualizadas (escala a cientos de productos)
- **useMemo** para evitar recálculos innecesarios
- **Fuentes del sistema** para carga instantánea
- **JSON embebido** para acceso sin latencia de red

### Accesibilidad
- **accessibilityRole** en todos los botones
- **accessibilityLabel** en elementos interactivos
- **Contraste WCAG 2.1 AA** en todos los textos
- **Tamaños táctiles** mínimos de 44px

### Internacionalización
- Sistema de i18n basado en el campo `i18n` de los JSON
- Fallback a español si un idioma no está disponible
- Nombres de idiomas en su propio idioma (UX nativa)
- Soporte para idiomas CJK (chino, japonés)

## 🐛 Problemas conocidos

1. **Imágenes placeholder**: Por ahora solo se muestran colores de categoría
2. **Sin persistencia**: El idioma seleccionado se pierde al cerrar la app
3. **Sin búsqueda**: No hay forma de buscar productos por nombre
4. **Sin offline**: Requiere conexión para cargar la app (aunque los datos están embebidos)

## 📞 Contacto

Para reportar problemas o sugerencias, contacta al equipo de desarrollo móvil.

---

**Versión**: 0.1.0 (Scaffolding inicial)  
**Última actualización**: 29 de agosto de 2026
