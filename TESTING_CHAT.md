# Testing del Chat - Guía Completa

## 🚀 Cómo Probar la App

### 1. Iniciar el Servidor de Desarrollo

```bash
cd /home/fmunyoz/Proyectos/opencode/do-jerez-app
npm start
```

Esto abrirá Expo Dev Tools en el navegador.

### 2. Opciones para Probar

#### Opción A: Expo Go (Recomendado para testing rápido)

1. Instala Expo Go en tu dispositivo:
   - iOS: [App Store](https://apps.apple.com/app/expo-go/id982107779)
   - Android: [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Escanea el QR code que aparece en la terminal o en el navegador

3. La app se cargará automáticamente en tu dispositivo

#### Opción B: Simulador iOS (Solo macOS)

```bash
npm run ios
```

Esto abrirá el simulador de iOS automáticamente.

#### Opción C: Emulador Android

1. Abre Android Studio y lanza un emulador
2. Ejecuta:

```bash
npm run android
```

#### Opción D: Web (Para testing rápido de UI)

```bash
npm run web
```

**Nota**: Algunas funcionalidades pueden no funcionar igual en web.

## 🧪 Checklist de Testing Manual

### ✅ Pantalla Inicial

- [ ] La app abre directamente en ChatScreen (no en CatalogScreen)
- [ ] El mensaje de bienvenida aparece automáticamente
- [ ] El mensaje de bienvenida está en el idioma correcto (español por defecto)
- [ ] El header muestra "Asistente Jerez" y el subtítulo
- [ ] Los botones del header están visibles: 📚 (catálogo) y ES (idioma)
- [ ] El botón 🗑️ (limpiar) NO está visible (solo hay 1 mensaje)
- [ ] El input muestra el placeholder correcto
- [ ] El botón de enviar está deshabilitado (campo vacío)

### ✅ Escribir Mensaje

- [ ] Puedo escribir en el campo de texto
- [ ] El placeholder desaparece al escribir
- [ ] El botón de enviar se habilita cuando hay texto
- [ ] Puedo escribir múltiples líneas (hasta 4)
- [ ] El campo crece verticalmente al escribir más líneas
- [ ] El contador de caracteres no supera 2000 (límite)

### ✅ Enviar Mensaje (Con Backend Mock)

**Nota**: Para probar sin backend real, usa el mock en `chatStore.ts` (ver sección "Mock para Testing" abajo).

- [ ] Al tocar el botón de enviar, el mensaje aparece alineado a la derecha
- [ ] El mensaje tiene el color oro viejo (#8B6914)
- [ ] El texto del mensaje es blanco
- [ ] El timestamp aparece debajo del mensaje
- [ ] El campo de texto se limpia automáticamente
- [ ] El indicador "Pensando..." aparece
- [ ] El input se deshabilita mientras carga
- [ ] El scroll baja automáticamente al último mensaje

### ✅ Recibir Respuesta (Con Backend Mock)

- [ ] La respuesta del asistente aparece alineada a la izquierda
- [ ] El mensaje tiene fondo blanco con borde gris
- [ ] El texto es negro cálido (#1A1614)
- [ ] El timestamp aparece debajo del mensaje
- [ ] Si hay fuentes, aparecen al final con viñetas
- [ ] El indicador "Pensando..." desaparece
- [ ] El input se habilita nuevamente
- [ ] El scroll baja automáticamente a la respuesta

### ✅ Conversación Múltiple

- [ ] Puedo enviar múltiples mensajes seguidos
- [ ] Los mensajes se alternan correctamente (usuario/asistente)
- [ ] El scroll siempre baja al último mensaje
- [ ] El botón 🗑️ aparece cuando hay más de 1 mensaje
- [ ] El historial se mantiene al navegar a otras pantallas y volver

### ✅ Limpiar Conversación

- [ ] Al tocar el botón 🗑️, los mensajes desaparecen
- [ ] El mensaje de bienvenida aparece nuevamente
- [ ] El botón 🗑️ desaparece (solo 1 mensaje)
- [ ] El input está habilitado y vacío

### ✅ Navegación al Catálogo

- [ ] Al tocar el botón 📚, navego a CatalogScreen
- [ ] Puedo ver la lista de productos
- [ ] Puedo volver al chat con el botón de atrás
- [ ] El historial del chat se mantiene al volver

### ✅ Cambio de Idioma

- [ ] Al tocar el botón ES, navego a LanguageSelectorScreen
- [ ] Puedo seleccionar otro idioma (ej: EN)
- [ ] Al volver al chat, todos los textos están en el nuevo idioma
- [ ] El mensaje de bienvenida se actualiza al nuevo idioma
- [ ] El placeholder del input se actualiza
- [ ] El indicador "Pensando..." se actualiza
- [ ] Los mensajes anteriores NO cambian de idioma (correcto)

### ✅ Manejo de Errores

**Nota**: Para probar errores, desconecta el WiFi o usa un backend que devuelva error.

- [ ] Si hay error de red, aparece un mensaje de error
- [ ] El mensaje de error es claro y en el idioma actual
- [ ] El mensaje de error tiene fondo amarillo y borde rojo
- [ ] El input se habilita nuevamente después del error
- [ ] Puedo reintentar enviando el mensaje de nuevo

### ✅ Accesibilidad

- [ ] Todos los botones tienen área táctil de al menos 44x44px
- [ ] El texto es legible con poca luz (alto contraste)
- [ ] Los botones responden al toque (feedback visual)
- [ ] El lector de pantalla lee correctamente los elementos (iOS/Android)
- [ ] Los tamaños de fuente son apropiados (mínimo 16px para cuerpo)

### ✅ Rendimiento

- [ ] La app carga rápidamente (<2 segundos)
- [ ] El scroll es fluido (60 FPS)
- [ ] No hay lag al escribir en el input
- [ ] No hay lag al enviar mensajes
- [ ] La app funciona bien con 20+ mensajes en el historial

### ✅ Responsive

- [ ] Funciona en iPhone SE (375x667) - pantalla pequeña
- [ ] Funciona en iPhone 14 Pro (393x852) - pantalla estándar
- [ ] Funciona en iPad (768x1024) - pantalla grande
- [ ] Las burbujas no son demasiado anchas en iPad
- [ ] El input es accesible con el teclado abierto

## 🔧 Mock para Testing (Sin Backend)

Para probar la app sin tener el backend funcionando, puedes usar este mock temporal:

### Paso 1: Modificar `src/store/chatStore.ts`

Busca la función `sendMessage` y reemplaza el bloque `try` con esto:

```typescript
try {
  // ============================================
  // MOCK PARA TESTING - COMENTAR EN PRODUCCIÓN
  // ============================================
  
  // Simular delay de red (2 segundos)
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Respuestas mock según el idioma
  const mockResponses: Record<Language, { response: string; sources: string[] }> = {
    es: {
      response: "Para ostras, te recomiendo un Fino o Manzanilla bien frío. Su frescura y salinidad complementan perfectamente el sabor del mar. La temperatura ideal es entre 6-8°C.",
      sources: ["Consejo Regulador DO Jerez", "Guía de maridaje oficial"]
    },
    en: {
      response: "For oysters, I recommend a well-chilled Fino or Manzanilla. Their freshness and salinity perfectly complement the taste of the sea. The ideal temperature is between 6-8°C.",
      sources: ["DO Jerez Regulatory Council", "Official pairing guide"]
    },
    fr: {
      response: "Pour les huîtres, je recommande un Fino ou une Manzanilla bien frais. Leur fraîcheur et leur salinité complètent parfaitement le goût de la mer. La température idéale est entre 6-8°C.",
      sources: ["Conseil Régulateur DO Jerez", "Guide d'accords officiels"]
    },
    de: {
      response: "Für Austern empfehle ich einen gut gekühlten Fino oder Manzanilla. Ihre Frische und Salzigkeit ergänzen den Geschmack des Meeres perfekt. Die ideale Temperatur liegt zwischen 6-8°C.",
      sources: ["Regulierungsrat DO Jerez", "Offizieller Paarungsführer"]
    },
    pt: {
      response: "Para ostras, recomendo um Fino ou Manzanilla bem gelado. Sua frescura e salinidade complementam perfeitamente o sabor do mar. A temperatura ideal é entre 6-8°C.",
      sources: ["Conselho Regulador DO Jerez", "Guia de harmonização oficial"]
    },
    it: {
      response: "Per le ostriche, consiglio un Fino o Manzanilla ben freddo. La loro freschezza e salinità completano perfettamente il sapore del mare. La temperatura ideale è tra 6-8°C.",
      sources: ["Consiglio Regolatore DO Jerez", "Guida ufficiale agli abbinamenti"]
    },
    zh: {
      response: "对于牡蛎，我推荐冰镇的菲诺或曼萨尼亚。它们的清新和咸味完美地补充了海洋的味道。理想温度在6-8°C之间。",
      sources: ["DO赫雷斯监管委员会", "官方配对指南"]
    },
    ja: {
      response: "牡蠣には、よく冷やしたフィノまたはマンサニージャをお勧めします。その爽やかさと塩味が海の味を完璧に引き立てます。理想的な温度は6-8°Cです。",
      sources: ["DOヘレス規制評議会", "公式ペアリングガイド"]
    },
  };
  
  const mockData = mockResponses[language] || mockResponses.es;
  
  // Agregar respuesta del asistente
  state.addMessage({
    role: 'assistant',
    content: mockData.response,
    sources: mockData.sources,
  });
  
  // ============================================
  // FIN DEL MOCK
  // ============================================
  
  // Comentar el código real del fetch:
  /*
  const API_URL = __DEV__ 
    ? 'http://localhost:3000/api/chat'
    : 'https://api.dojerez.app/api/chat';
  
  // ... resto del código de fetch ...
  */
  
} catch (error) {
  // ... manejo de errores ...
}
```

### Paso 2: Reiniciar la App

```bash
# Detener el servidor (Ctrl+C)
# Volver a iniciar
npm start
```

### Paso 3: Probar

Ahora puedes enviar mensajes y recibirás respuestas mock después de 2 segundos.

### Paso 4: Restaurar el Código Real

Cuando el backend esté listo, simplemente elimina el bloque del mock y descomenta el código real del fetch.

## 🐛 Problemas Comunes y Soluciones

### Problema: "Cannot find module '@anthropic-ai/sdk'"

**Causa**: El backend tiene dependencias que no están instaladas.

**Solución**: Esto es normal, el backend es responsabilidad de @backend-api. El frontend funciona independientemente.

### Problema: "Network request failed"

**Causa**: El backend no está corriendo o la URL es incorrecta.

**Solución**: Usa el mock para testing (ver arriba) o espera a que @backend-api implemente el endpoint.

### Problema: El mensaje de bienvenida no aparece

**Causa**: El efecto de `useEffect` puede no ejecutarse correctamente.

**Solución**: Verifica que `messages.length === 0` en el primer render. Si persiste, revisa la consola de Expo.

### Problema: El scroll no baja automáticamente

**Causa**: El `FlatList` puede no tener la referencia correcta.

**Solución**: Verifica que `flatListRef.current` no sea `null`. Aumenta el timeout del `setTimeout` a 200ms.

### Problema: El teclado tapa el input

**Causa**: `KeyboardAvoidingView` puede no estar configurado correctamente.

**Solución**: Ajusta el `keyboardVerticalOffset` en `ChatInput.tsx`. Prueba con valores entre 0 y 100.

### Problema: Los textos no cambian de idioma

**Causa**: El componente no se re-renderiza al cambiar el idioma.

**Solución**: Verifica que `useCurrentLanguage()` esté en el componente y que `useMemo` dependa de `currentLanguage`.

### Problema: El botón de enviar no se habilita

**Causa**: La validación de `text.trim()` puede estar fallando.

**Solución**: Verifica que el estado `text` se actualice correctamente con `onChangeText`.

## 📊 Métricas de Rendimiento

### Objetivos

- **Tiempo de carga inicial**: <2 segundos
- **Tiempo de respuesta del mock**: 2 segundos (simulado)
- **Tiempo de respuesta del backend real**: <5 segundos (objetivo)
- **FPS del scroll**: 60 FPS
- **Memoria usada**: <100 MB

### Cómo Medir

#### En Expo Dev Tools

1. Abre la consola de Expo
2. Ve a "Performance"
3. Observa el FPS y el uso de memoria

#### En React Native Debugger

1. Instala [React Native Debugger](https://github.com/jhen0409/react-native-debugger)
2. Abre la app con el debugger
3. Ve a "Performance" → "Record"
4. Interactúa con la app
5. Detén la grabación y analiza

## 🎯 Casos de Uso para Testing

### Caso 1: Sommelier en Sala

**Escenario**: Un sommelier está atendiendo una mesa y necesita una recomendación rápida.

**Pasos**:
1. Abre la app (debe ser rápido, <2 segundos)
2. Escribe: "¿Qué vino para ostras?"
3. Envía el mensaje
4. Lee la respuesta (debe ser clara y concisa)
5. Muestra la respuesta al cliente

**Criterio de éxito**: El sommelier obtiene la respuesta en <10 segundos totales.

### Caso 2: Chef Consultando Maridaje

**Escenario**: Un chef está diseñando un menú y necesita ideas de maridaje.

**Pasos**:
1. Abre la app
2. Escribe: "¿Qué vino para un plato de atún rojo?"
3. Lee la respuesta
4. Pregunta: "¿Y para postres?"
5. Lee la segunda respuesta
6. Va al catálogo para ver fichas completas

**Criterio de éxito**: El chef puede tener una conversación fluida y acceder al catálogo sin perder el contexto.

### Caso 3: Sommelier Internacional

**Escenario**: Un sommelier japonés quiere aprender sobre vinos de Jerez.

**Pasos**:
1. Abre la app (idioma por defecto: español)
2. Cambia el idioma a japonés (JA)
3. Lee el mensaje de bienvenida en japonés
4. Escribe una pregunta en japonés
5. Recibe la respuesta en japonés

**Criterio de éxito**: Toda la interfaz y las respuestas están en japonés.

### Caso 4: Uso sin Conexión

**Escenario**: Un sommelier está en una bodega sin WiFi.

**Pasos**:
1. Abre la app (funciona, los datos están embebidos)
2. Intenta enviar un mensaje en el chat
3. Ve un error de conexión
4. Va al catálogo (funciona, los datos están embebidos)
5. Consulta fichas de productos

**Criterio de éxito**: El catálogo funciona sin conexión, el chat muestra un error claro.

## 📝 Reporte de Bugs

Si encuentras un bug, repórtalo con esta información:

```markdown
### Bug: [Título descriptivo]

**Descripción**: [Qué pasó]

**Pasos para reproducir**:
1. [Paso 1]
2. [Paso 2]
3. [Paso 3]

**Comportamiento esperado**: [Qué debería pasar]

**Comportamiento actual**: [Qué pasó realmente]

**Entorno**:
- Dispositivo: [iPhone 14 Pro / Pixel 7 / etc.]
- OS: [iOS 17.0 / Android 14 / etc.]
- Versión de la app: [1.0.0]
- Idioma: [ES / EN / etc.]

**Screenshots**: [Si aplica]

**Logs**: [Copia los logs de la consola de Expo]
```

## ✅ Checklist Final

Antes de considerar el chat como "listo para producción":

- [ ] Todos los tests manuales pasan
- [ ] Funciona en los 8 idiomas
- [ ] Funciona en iOS y Android
- [ ] Funciona en pantallas pequeñas (iPhone SE)
- [ ] Funciona en pantallas grandes (iPad)
- [ ] El backend está implementado y funcionando
- [ ] Los errores se manejan gracefully
- [ ] La accesibilidad cumple WCAG 2.1 AA
- [ ] El rendimiento es aceptable (60 FPS)
- [ ] No hay memory leaks
- [ ] El código está documentado
- [ ] Los tests automatizados pasan (cuando existan)

---

**Creado por**: @mobile-react-native  
**Fecha**: 30 de agosto de 2026  
**Versión**: 1.0  
**Estado**: ✅ Listo para testing
