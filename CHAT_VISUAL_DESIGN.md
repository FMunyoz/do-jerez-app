# Diseño Visual del Chat - Pantalla Principal

## 🎨 Paleta de Colores

### Colores del Chat

```
Usuario (Mensajes propios):
  Background: #8B6914 (Oro viejo - color primario)
  Texto:      #FFFFFF (Blanco)
  Borde:      Ninguno

Asistente (Mensajes del bot):
  Background: #FFFFFF (Blanco)
  Texto:      #1A1614 (Negro cálido)
  Borde:      #E5E0D8 (Gris muy claro)

Header:
  Background: #FFFFFF (Blanco)
  Texto:      #1A1614 (Negro cálido)
  Borde:      #E5E0D8 (Gris muy claro)

Input:
  Background: #F0EDE7 (Beige claro)
  Texto:      #1A1614 (Negro cálido)
  Placeholder: #A39B92 (Gris)
  Borde:      #C9C1B5 (Gris medio)

Botón Enviar:
  Background: #8B6914 (Oro viejo)
  Ícono:      #FFFFFF (Blanco)

Indicador de Carga:
  Background: #FFFFFF (Blanco)
  Texto:      #4A3728 (Marrón bodega)
  Spinner:    #8B6914 (Oro viejo)

Error:
  Background: #FFF9E6 (Amarillo muy pálido)
  Texto:      #8B2E2E (Rojo vino)
  Borde:      #8B2E2E (Rojo vino)
```

## 📱 Mockups de Pantalla

### 1. Estado Inicial (Mensaje de Bienvenida)

```
┌─────────────────────────────────────────────┐
│ ┌─────────────────────────────────────────┐ │
│ │ Asistente Jerez          🗑️ 📚 ES     │ │ ← Header (blanco)
│ │ Experto en DO Jerez-Xérès-Sherry       │ │
│ └─────────────────────────────────────────┘ │
│                                             │
│  ┌───────────────────────────────────────┐ │
│  │ Hola, soy tu asistente experto en    │ │ ← Mensaje del asistente
│  │ vinos de Jerez, brandy de Jerez y    │ │   (blanco con borde)
│  │ vinagre de Jerez. ¿En qué puedo      │ │
│  │ ayudarte?                             │ │
│  └───────────────────────────────────────┘ │
│  10:30                                      │
│                                             │
│                                             │
│                                             │
│                                             │
│                                             │
│                                             │
│                                             │
│ ┌─────────────────────────────────────────┐ │
│ │ ┌─────────────────────────────────┐ ▶ │ │ ← Input (beige)
│ │ │ Pregúntame sobre vinos de Jerez...│ │ │
│ │ └─────────────────────────────────┘   │ │
│ └─────────────────────────────────────────┘ │
└─────────────────────────────────────────────┘
```

### 2. Conversación en Progreso

```
┌─────────────────────────────────────────────┐
│ ┌─────────────────────────────────────────┐ │
│ │ Asistente Jerez       🗑️ 📚 ES        │ │
│ │ Experto en DO Jerez-Xérès-Sherry       │ │
│ └─────────────────────────────────────────┘ │
│                                             │
│  ┌───────────────────────────────────────┐ │
│  │ Hola, soy tu asistente experto...    │ │
│  └───────────────────────────────────────┘ │
│  10:30                                      │
│                                             │
│              ┌──────────────────────────┐   │
│              │ ¿Qué vino recomiendas   │   │ ← Mensaje del usuario
│              │ para ostras?            │   │   (oro viejo)
│              └──────────────────────────┘   │
│                                    10:31    │
│                                             │
│  ┌───────────────────────────────────────┐ │
│  │ Para ostras, te recomiendo un Fino o │ │ ← Respuesta del asistente
│  │ Manzanilla bien frío. Su frescura y  │ │   (blanco con borde)
│  │ salinidad complementan perfectamente │ │
│  │ el sabor del mar.                    │ │
│  │                                      │ │
│  │ Fuentes:                             │ │
│  │ • Consejo Regulador DO Jerez        │ │
│  │ • Guía de maridaje oficial          │ │
│  └───────────────────────────────────────┘ │
│  10:31                                      │
│                                             │
│ ┌─────────────────────────────────────────┐ │
│ │ ┌─────────────────────────────────┐ ▶ │ │
│ │ │ Pregúntame sobre vinos de Jerez...│ │ │
│ │ └─────────────────────────────────┘   │ │
│ └─────────────────────────────────────────┘ │
└─────────────────────────────────────────────┘
```

### 3. Estado de Carga (Pensando...)

```
┌─────────────────────────────────────────────┐
│ ┌─────────────────────────────────────────┐ │
│ │ Asistente Jerez       🗑️ 📚 ES        │ │
│ │ Experto en DO Jerez-Xérès-Sherry       │ │
│ └─────────────────────────────────────────┘ │
│                                             │
│  ┌───────────────────────────────────────┐ │
│  │ Hola, soy tu asistente experto...    │ │
│  └───────────────────────────────────────┘ │
│  10:30                                      │
│                                             │
│              ┌──────────────────────────┐   │
│              │ ¿Cuál es la diferencia  │   │
│              │ entre Fino y Manzanilla?│   │
│              └──────────────────────────┘   │
│                                    10:32    │
│                                             │
│  ┌───────────────────────────────────────┐ │
│  │ ⏳ Pensando...                        │ │ ← Indicador de carga
│  └───────────────────────────────────────┘ │
│                                             │
│                                             │
│                                             │
│ ┌─────────────────────────────────────────┐ │
│ │ ┌─────────────────────────────────┐   │ │ ← Input deshabilitado
│ │ │ Pregúntame sobre vinos de Jerez...│ │ │   (gris)
│ │ └─────────────────────────────────┘   │ │
│ └─────────────────────────────────────────┘ │
└─────────────────────────────────────────────┘
```

### 4. Estado de Error

```
┌─────────────────────────────────────────────┐
│ ┌─────────────────────────────────────────┐ │
│ │ Asistente Jerez       🗑️ 📚 ES        │ │
│ │ Experto en DO Jerez-Xérès-Sherry       │ │
│ └─────────────────────────────────────────┘ │
│                                             │
│  ┌───────────────────────────────────────┐ │
│  │ Hola, soy tu asistente experto...    │ │
│  └───────────────────────────────────────┘ │
│  10:30                                      │
│                                             │
│              ┌──────────────────────────┐   │
│              │ ¿Qué temperatura ideal  │   │
│              │ para servir Amontillado?│   │
│              └──────────────────────────┘   │
│                                    10:33    │
│                                             │
│  ┌───────────────────────────────────────┐ │
│  │ ⚠️ Error de conexión. Verifica tu   │ │ ← Mensaje de error
│  │ internet.                            │ │   (amarillo con borde rojo)
│  └───────────────────────────────────────┘ │
│                                             │
│                                             │
│ ┌─────────────────────────────────────────┐ │
│ │ ┌─────────────────────────────────┐ ▶ │ │
│ │ │ Pregúntame sobre vinos de Jerez...│ │ │
│ │ └─────────────────────────────────┘   │ │
│ └─────────────────────────────────────────┘ │
└─────────────────────────────────────────────┘
```

### 5. Conversación Larga (Scroll)

```
┌─────────────────────────────────────────────┐
│ ┌─────────────────────────────────────────┐ │
│ │ Asistente Jerez       🗑️ 📚 ES        │ │
│ │ Experto en DO Jerez-Xérès-Sherry       │ │
│ └─────────────────────────────────────────┘ │
│                                             │
│  [Scroll hacia arriba para ver más...]     │
│                                             │
│              ┌──────────────────────────┐   │
│              │ ¿Y para postres?        │   │
│              └──────────────────────────┘   │
│                                    10:35    │
│                                             │
│  ┌───────────────────────────────────────┐ │
│  │ Para postres, te recomiendo un Pedro │ │
│  │ Ximénez. Su dulzor intenso y notas   │ │
│  │ de pasas y dátiles lo hacen perfecto │ │
│  │ para acompañar chocolate o helados.  │ │
│  └───────────────────────────────────────┘ │
│  10:35                                      │
│                                             │
│              ┌──────────────────────────┐   │
│              │ Gracias, muy útil       │   │
│              └──────────────────────────┘   │
│                                    10:36    │
│                                             │
│  ┌───────────────────────────────────────┐ │
│  │ ¡De nada! ¿Hay algo más en lo que   │ │
│  │ pueda ayudarte?                      │ │
│  └───────────────────────────────────────┘ │
│  10:36                                      │
│                                             │
│ ┌─────────────────────────────────────────┐ │
│ │ ┌─────────────────────────────────┐ ▶ │ │
│ │ │ Pregúntame sobre vinos de Jerez...│ │ │
│ │ └─────────────────────────────────┘   │ │
│ └─────────────────────────────────────────┘ │
└─────────────────────────────────────────────┘
```

## 🔘 Elementos Interactivos

### Header

```
┌─────────────────────────────────────────────┐
│ Asistente Jerez                             │ ← Título (H3, 20px)
│ Experto en DO Jerez-Xérès-Sherry           │ ← Subtítulo (12px)
│                                             │
│                          [🗑️] [📚] [ES]    │
│                           ↑    ↑    ↑      │
│                           │    │    └─ Idioma (48x40px)
│                           │    └────── Catálogo (40x40px)
│                           └─────────── Limpiar (40x40px)
└─────────────────────────────────────────────┘
```

**Botones del Header:**

1. **🗑️ Limpiar** (40x40px)
   - Solo visible si hay más de 1 mensaje
   - Background: `#F0EDE7` (beige claro)
   - Al tocar: Limpia la conversación y muestra mensaje de bienvenida

2. **📚 Catálogo** (40x40px)
   - Siempre visible
   - Background: `#4A3728` (marrón bodega)
   - Al tocar: Navega a CatalogScreen

3. **ES Idioma** (48x40px)
   - Siempre visible
   - Background: `#8B6914` (oro viejo)
   - Texto: Código de idioma en mayúsculas
   - Al tocar: Navega a LanguageSelectorScreen

### Burbujas de Mensaje

```
Usuario (Derecha):
┌─────────────────────────────────────────────┐
│                  ┌──────────────────────┐   │
│                  │ ¿Qué vino para      │   │ ← 80% ancho máximo
│                  │ ostras?             │   │   Padding: 16px
│                  └──────────────────────┘   │   Border radius: 12px
│                                    10:31    │   (esquina inferior derecha: 4px)
└─────────────────────────────────────────────┘

Asistente (Izquierda):
┌─────────────────────────────────────────────┐
│  ┌───────────────────────────────────────┐  │
│  │ Para ostras, te recomiendo un Fino o │  │ ← 80% ancho máximo
│  │ Manzanilla bien frío...              │  │   Padding: 16px
│  │                                      │  │   Border radius: 12px
│  │ Fuentes:                             │  │   (esquina inferior izquierda: 4px)
│  │ • Consejo Regulador DO Jerez        │  │   Border: 1px gris claro
│  └───────────────────────────────────────┘  │
│  10:31                                      │
└─────────────────────────────────────────────┘
```

### Input de Texto

```
┌─────────────────────────────────────────────┐
│ ┌─────────────────────────────────────┐ ▶ │
│ │ Pregúntame sobre vinos de Jerez...  │ │ │
│ │                                     │ │ │ ← Multilinea (max 4 líneas)
│ │                                     │ │ │   Padding: 12px horizontal
│ └─────────────────────────────────────┘ │ │   Border radius: 12px
│                                         │ │   Border: 1px gris medio
│                                         │ │
│                                      [▶]│ │ ← Botón enviar (44x44px)
│                                         │ │   Border radius: 22px (círculo)
└─────────────────────────────────────────────┘
```

**Estados del Input:**

1. **Normal** (habilitado)
   - Background: `#F0EDE7` (beige claro)
   - Border: `#C9C1B5` (gris medio)
   - Botón: `#8B6914` (oro viejo)

2. **Deshabilitado** (cargando)
   - Background: `#F0EDE7` (beige claro)
   - Border: `#C9C1B5` (gris medio)
   - Botón: `#A39B92` (gris) con opacidad 0.5

3. **Vacío** (sin texto)
   - Botón deshabilitado (gris)

## 📐 Medidas y Espaciado

### Espaciado General

```
Screen padding:        16px (lateral)
Message margin:        12px (entre mensajes)
Header padding:        16px (horizontal), 12px (vertical)
Input padding:         16px (horizontal), 12px (vertical)
Button gap:            8px (entre botones del header)
```

### Tamaños de Fuente

```
Título (Header):       20px (H3)
Subtítulo (Header):    12px (Caption)
Mensaje:               16px (Body)
Timestamp:             12px (Caption)
Fuentes:               12px (Caption)
Placeholder:           16px (Body)
Botón idioma:          14px (Label)
```

### Áreas Táctiles

```
Botón limpiar:         40x40px
Botón catálogo:        40x40px
Botón idioma:          48x40px (más ancho para texto)
Botón enviar:          44x44px (mínimo recomendado)
Burbuja de mensaje:    Toda el área es táctil (futuro: copiar texto)
```

## 🌈 Variaciones por Idioma

### Español (ES)

```
Título:       "Asistente Jerez"
Subtítulo:    "Experto en DO Jerez-Xérès-Sherry"
Placeholder:  "Pregúntame sobre vinos de Jerez..."
Pensando:     "Pensando..."
```

### English (EN)

```
Título:       "Jerez Assistant"
Subtítulo:    "Expert in DO Jerez-Xérès-Sherry"
Placeholder:  "Ask me about Sherry wines..."
Pensando:     "Thinking..."
```

### Français (FR)

```
Título:       "Assistant Jerez"
Subtítulo:    "Expert en DO Jerez-Xérès-Sherry"
Placeholder:  "Posez-moi des questions sur les vins de Jerez..."
Pensando:     "Réflexion..."
```

### Deutsch (DE)

```
Título:       "Jerez-Assistent"
Subtítulo:    "Experte für DO Jerez-Xérès-Sherry"
Placeholder:  "Fragen Sie mich über Sherry-Weine..."
Pensando:     "Denke nach..."
```

### Português (PT)

```
Título:       "Assistente Jerez"
Subtítulo:    "Especialista em DO Jerez-Xérès-Sherry"
Placeholder:  "Pergunte-me sobre vinhos de Jerez..."
Pensando:     "Pensando..."
```

### Italiano (IT)

```
Título:       "Assistente Jerez"
Subtítulo:    "Esperto in DO Jerez-Xérès-Sherry"
Placeholder:  "Chiedimi dei vini di Jerez..."
Pensando:     "Pensando..."
```

### 中文 (ZH)

```
Título:       "赫雷斯助手"
Subtítulo:    "DO赫雷斯-雪莉酒专家"
Placeholder:  "问我关于赫雷斯葡萄酒的问题..."
Pensando:     "思考中..."
```

### 日本語 (JA)

```
Título:       "ヘレスアシスタント"
Subtítulo:    "DOヘレス・シェリー専門家"
Placeholder:  "シェリーワインについて質問してください..."
Pensando:     "考え中..."
```

## 🎭 Animaciones (Futuras)

### Entrada de Mensajes

```
1. Mensaje del usuario:
   - Fade in + slide from right (200ms)
   - Ease out

2. Mensaje del asistente:
   - Fade in + slide from left (200ms)
   - Ease out

3. Indicador de carga:
   - Fade in (150ms)
   - Spinner animado (rotación continua)

4. Scroll automático:
   - Smooth scroll to bottom (300ms)
```

### Interacciones

```
1. Botones:
   - Scale down on press (0.95)
   - Bounce back on release

2. Input:
   - Border color change on focus
   - Smooth transition (200ms)

3. Limpiar conversación:
   - Fade out messages (300ms)
   - Fade in welcome message (300ms)
```

## 📱 Responsive Design

### iPhone SE (375x667)

```
- Burbujas: 80% ancho máximo = 300px
- Input: Altura mínima 44px
- Header: 2 líneas (título + subtítulo)
- Mensajes visibles: ~4-5 burbujas
```

### iPhone 14 Pro (393x852)

```
- Burbujas: 80% ancho máximo = 314px
- Input: Altura mínima 44px
- Header: 2 líneas (título + subtítulo)
- Mensajes visibles: ~6-7 burbujas
```

### iPad (768x1024)

```
- Burbujas: 80% ancho máximo = 614px (demasiado ancho)
  → Limitar a 500px máximo
- Input: Centrado, max 600px
- Header: Más espacioso
- Mensajes visibles: ~10-12 burbujas
```

## 🌙 Modo Oscuro (Futuro)

```
Colores ajustados para modo oscuro:

Background:       #1A1614 (negro cálido)
Usuario:          #B8941F (oro claro)
Asistente:        #2D211A (marrón muy oscuro)
Texto usuario:    #1A1614 (negro cálido)
Texto asistente:  #F8F6F3 (beige muy claro)
Input:            #2D211A (marrón muy oscuro)
Header:           #2D211A (marrón muy oscuro)
```

---

**Diseñado por**: @mobile-react-native  
**Fecha**: 30 de agosto de 2026  
**Versión**: 1.0  
**Estado**: ✅ Implementado
