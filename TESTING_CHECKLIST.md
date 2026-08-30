# 📋 Checklist de Pruebas - App DO Jerez

## 🎯 Para Federico: Prueba estos escenarios

### 🚀 Instalación y Arranque

- [ ] **Instalar Expo Go** en tu teléfono
  - iOS: [App Store](https://apps.apple.com/app/expo-go/id982107779)
  - Android: [Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

- [ ] **Ejecutar la app**
  ```bash
  npm install
  npm start
  ```

- [ ] **Escanear QR** con Expo Go
  - iOS: Usar app de Cámara
  - Android: Usar Expo Go directamente

- [ ] **Esperar carga** (1-2 minutos la primera vez)

---

## 📱 Pantalla de Catálogo

### Visualización
- [ ] Se muestran **16 productos** en total
- [ ] Cada tarjeta muestra:
  - [ ] Nombre del producto
  - [ ] Descripción corta
  - [ ] Barra de color de categoría (arriba)
  - [ ] Badge "DO" (si aplica)

### Filtros
- [ ] Botón **"Todos"** muestra los 16 productos
- [ ] Botón **"Vinos de Jerez"** muestra 12 productos
- [ ] Botón **"Vermouth"** muestra 1 producto
- [ ] Botón **"Vinagre"** muestra 3 productos
- [ ] El contador de productos se actualiza correctamente

### Navegación
- [ ] Tocar una tarjeta abre el detalle del producto
- [ ] Botón de idioma (esquina superior derecha) funciona

---

## 📄 Pantalla de Detalle de Producto

### Prueba con Fino
- [ ] Abrir **Fino** desde el catálogo
- [ ] Verificar que se muestra:
  - [ ] Nombre: "Fino"
  - [ ] Badge "Jerez-Xérès-Sherry"
  - [ ] Descripción completa
  - [ ] Notas de cata (Aspecto, Nariz, Boca)
  - [ ] Maridajes (Platos, Técnicas, Ingredientes)
  - [ ] Servicio (Temperatura, Copa, Conservación)
  - [ ] Datos técnicos (Graduación, Crianza)

### Prueba con Vermouth
- [ ] Abrir **Vermouth de Jerez** desde el catálogo
- [ ] Verificar que se muestra:
  - [ ] **Disclaimer destacado** (fondo amarillo, borde dorado)
  - [ ] Texto del disclaimer: "NO tiene Denominación de Origen"
  - [ ] Resto de información del producto

### Navegación
- [ ] Botón **← (atrás)** vuelve al catálogo
- [ ] El producto sigue filtrado si había un filtro activo

---

## 🌍 Selector de Idioma

### Acceso
- [ ] Desde el catálogo, tocar botón de idioma (ej: "ES")
- [ ] Se abre pantalla de selector de idioma

### Idiomas Disponibles
- [ ] Se muestran **8 idiomas**:
  - [ ] Español
  - [ ] English
  - [ ] Français
  - [ ] Deutsch
  - [ ] Português
  - [ ] Italiano
  - [ ] 中文
  - [ ] 日本語

### Cambio de Idioma
- [ ] Tocar un idioma diferente
- [ ] La app vuelve al catálogo automáticamente
- [ ] **Todo el contenido** se actualiza al nuevo idioma:
  - [ ] Títulos de pantallas
  - [ ] Nombres de productos
  - [ ] Descripciones
  - [ ] Filtros de categoría
  - [ ] Botones

### Prueba Específica: Vermouth en Inglés
- [ ] Cambiar idioma a **English**
- [ ] Abrir **Vermouth de Jerez**
- [ ] Verificar que el disclaimer dice:
  > "Vermouth de Jerez does NOT have its own Denomination of Origin..."

### Prueba Específica: Vermouth en Chino
- [ ] Cambiar idioma a **中文**
- [ ] Abrir **Vermouth de Jerez**
- [ ] Verificar que el disclaimer está en chino
- [ ] Verificar que el texto es legible (no cortado)

---

## 🎨 Diseño y Usabilidad

### Colores
- [ ] La paleta de colores es **elegante y profesional**
- [ ] Los colores evocan **vinos de Jerez** (dorados, marrones)
- [ ] El contraste es **suficiente** para leer en poca luz

### Tipografía
- [ ] Los textos son **legibles** sin forzar la vista
- [ ] Los títulos se **distinguen claramente** del cuerpo
- [ ] Las descripciones largas son **cómodas de leer**

### Espaciado
- [ ] Los elementos no están **apretados**
- [ ] Hay **espacio para respirar** entre secciones
- [ ] Los márgenes son **generosos**

### Botones
- [ ] Los botones son **suficientemente grandes** para tocar con el dedo
- [ ] Se puede tocar con **una mano** sin problemas
- [ ] Los botones responden al toque (**feedback visual**)

### Scroll
- [ ] El scroll es **suave** y natural
- [ ] No hay **lag** o stuttering
- [ ] Las listas largas se desplazan **fluidamente**

---

## 🔍 Casos de Uso Reales

### Sommelier en Sala
**Escenario**: Estás en el comedor, un cliente pregunta por un Amontillado.

- [ ] Abrir la app (¿tarda mucho?)
- [ ] Filtrar por "Vinos de Jerez"
- [ ] Encontrar "Amontillado" (¿es fácil?)
- [ ] Leer notas de cata (¿son legibles con poca luz?)
- [ ] Recomendar maridajes (¿la info es útil?)

### Chef en Cocina
**Escenario**: Quieres usar vinagre de Jerez en un plato.

- [ ] Filtrar por "Vinagre"
- [ ] Comparar los 3 tipos (estándar, reserva, gran reserva)
- [ ] Leer usos culinarios
- [ ] ¿La información es suficiente para decidir?

### Sommelier Internacional
**Escenario**: Cliente japonés pregunta por vinos de Jerez.

- [ ] Cambiar idioma a **日本語**
- [ ] Mostrar ficha de producto al cliente
- [ ] ¿El cliente entiende la información?
- [ ] ¿El disclaimer del vermouth es claro en japonés?

---

## 🐛 Problemas a Reportar

Si encuentras alguno de estos problemas, **anótalo**:

### Errores Críticos
- [ ] La app se cierra inesperadamente (crash)
- [ ] No se muestran productos
- [ ] El cambio de idioma no funciona
- [ ] El disclaimer del vermouth no aparece

### Errores Menores
- [ ] Textos cortados o superpuestos
- [ ] Colores que no se ven bien
- [ ] Botones difíciles de tocar
- [ ] Scroll que no funciona suavemente

### Mejoras Sugeridas
- [ ] Información que falta
- [ ] Orden de elementos que no tiene sentido
- [ ] Textos que podrían ser más claros
- [ ] Funcionalidades que te gustaría tener

---

## 📝 Feedback Específico

### Diseño
**¿La paleta de colores refleja la identidad de DO Jerez?**
- [ ] Sí, perfectamente
- [ ] Sí, pero podría mejorar
- [ ] No, necesita cambios

**Comentarios**:
```
[Escribe aquí tus comentarios sobre el diseño]
```

### Usabilidad
**¿Los botones son suficientemente grandes para uso con manos ocupadas?**
- [ ] Sí, perfectos
- [ ] Sí, pero algunos son pequeños
- [ ] No, son difíciles de tocar

**Comentarios**:
```
[Escribe aquí tus comentarios sobre usabilidad]
```

### Contenido
**¿La información de las fichas es suficiente para tu trabajo?**
- [ ] Sí, completa
- [ ] Sí, pero falta algo
- [ ] No, necesita más información

**¿Qué información falta?**:
```
[Escribe aquí qué información adicional necesitas]
```

### Idiomas
**¿Las traducciones son correctas y naturales?**
- [ ] Sí, en todos los idiomas que conozco
- [ ] Sí, pero algunas suenan raras
- [ ] No, hay errores

**Idiomas probados**:
```
[Lista los idiomas que probaste]
```

---

## 🎯 Prioridades para Siguiente Iteración

**Ordena estas funcionalidades por prioridad (1 = más importante)**:

- [ ] **Imágenes reales** de productos (ahora son placeholders)
- [ ] **Búsqueda** de productos por nombre
- [ ] **Favoritos** (marcar productos para acceso rápido)
- [ ] **Chat con asistente IA** para preguntas
- [ ] **Modo oscuro** (para uso nocturno)
- [ ] **Compartir** fichas de producto
- [ ] **Filtros avanzados** (por graduación, crianza, etc.)
- [ ] **Comparar** productos lado a lado

**Otra funcionalidad que necesitas**:
```
[Describe aquí cualquier funcionalidad que no esté en la lista]
```

---

## ✅ Resumen Final

**¿La app cumple con el objetivo de ser una herramienta útil para sommeliers y chefs?**
- [ ] Sí, completamente
- [ ] Sí, pero necesita mejoras
- [ ] No, necesita cambios importantes

**Comentarios finales**:
```
[Escribe aquí tus comentarios generales sobre la app]
```

**¿Recomendarías esta app a otros profesionales del sector?**
- [ ] Sí, sin dudas
- [ ] Sí, después de algunas mejoras
- [ ] No, necesita más trabajo

---

**Gracias por probar la app! 🙏**

Tu feedback es crucial para mejorarla y hacerla realmente útil para profesionales del sector.

---

**Fecha de prueba**: _______________  
**Dispositivo**: _______________  
**Sistema operativo**: _______________  
**Versión de la app**: 0.1.0
