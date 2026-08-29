# Fase 0: Taxonomía de Contenido — Resumen Ejecutivo

**Fecha creación:** 2026-08-28  
**Última actualización:** 2026-08-28  
**Autor:** Agente `conocimiento-do-jerez`  
**Verificado por:** Agente `verificacion-fuentes`  
**Estado:** ✅ Fase 0 completada — Verificación parcial realizada

---

## Entregables generados

| Archivo | Descripción | Estado |
|---------|-------------|--------|
| `docs/taxonomia-contenido.md` | Documento completo de taxonomía: DOs, categorías, tipos de producto, estructura de fichas, mapeo de bodegas, decisiones de diseño | ✅ Generado |
| `docs/schemas/product-card.schema.json` | JSON Schema de la ficha de producto (validable, usable por backend) | ✅ Generado |
| `docs/schemas/producer-card.schema.json` | JSON Schema de la ficha de bodega/productor | ✅ Generado |
| `docs/data/producers-mapping.json` | Mapeo inicial de las 7 bodegas a sus líneas de producto | ✅ Generado y parcialmente verificado |
| `docs/verificacion-taxonomia.md` | **NUEVO:** Informe exhaustivo de verificación de fuentes | ✅ Completado |

---

## Resumen de la taxonomía

### Denominaciones de Origen cubiertas

| DO | Productos amparados | Bodegas del proyecto |
|----|---------------------|----------------------|
| **Jerez-Xérès-Sherry** | Vinos de Jerez (excepto Manzanilla), Brandy de Jerez, Vinagre de Jerez | Dios Baco, Diez Mérito, Tradición, Maestro Sierra, Yuste*, Hidalgo* |
| **Manzanilla-Sanlúcar de Barrameda** | Manzanilla, Manzanilla Pasada | Yuste, Hidalgo |

*Yuste e Hidalgo operan bajo ambas DOs por estar en Sanlúcar.

### Categorías de producto

```
├── VINOS DE JEREZ (DO)
│   ├── Generosos (secos)
│   │   ├── Fino
│   │   ├── Manzanilla (DO propia)
│   │   ├── Manzanilla Pasada
│   │   ├── Amontillado
│   │   ├── Oloroso
│   │   └── Palo Cortado
│   ├── Generosos de Licor
│   │   ├── Pale Cream
│   │   ├── Medium
│   │   └── Cream
│   └── Dulces Naturales
│       ├── Pedro Ximénez
│       └── Moscatel
│
├── BRANDY DE JEREZ (DO)
│   ├── Solera
│   ├── Solera Reserva
│   └── Solera Gran Reserva
│
├── VINAGRE DE JEREZ (DOP)
│   ├── Vinagre de Jerez
│   ├── Reserva
│   ├── Gran Reserva
│   └── Variantes (al PX, al Moscatel)
│
└── VERMOUTH DE JEREZ (SIN DO) ⚠️
    ├── Blanco / Dry
    ├── Rojo / Rosso
    └── Reserva
```

### Bodegas y sus líneas de producto

| Bodega | Ciudad | Sherry | Brandy | Vinagre | Vermouth | Estado verificación |
|--------|--------|--------|--------|---------|----------|---------------------|
| Dios Baco (1848) | Jerez | ✓ | ✓ | ? | ✓ | ✅ Parcial |
| Diez Mérito | Jerez | ✓ | ✓ | ✓ | ✓ | ✅ Parcial |
| Tradición | Jerez | ✓ (solo VORS) | ✓ | ✓ | ✓ | ⚠️ Pendiente |
| Maestro Sierra | Jerez | ✓ | — | — | ✓ | ⚠️ Pendiente |
| Yuste | Sanlúcar | ✓ + Manzanilla | — | — | ✓ | ⚠️ Pendiente |
| Hidalgo | Sanlúcar | ✓ + Manzanilla | — | — | ✓ | ⚠️ Pendiente |
| **Xeranthia (2017)** | Jerez | **✓** | — | — | **✓** | ✅ Verificado |

**⚠️ CORRECCIÓN IMPORTANTE:** Xeranthia SÍ produce vinos de Jerez con DO (Oloroso, Pedro Ximénez, Cream), aunque su especialización principal es el vermouth artesanal (sin DO).

---

## Decisiones de diseño tomadas

### Confirmadas

1. **Granularidad:** Una ficha por TIPO de producto (ej: "Amontillado"), no por producto específico de bodega.
2. **Vermouth separado:** Categoría propia al mismo nivel que sherry/brandy/vinegar, con flag `do.protected: false` obligatorio.
3. **Idioma base:** Español. Los otros 7 idiomas se generan por traducción.
4. **Disclaimer obligatorio:** Toda ficha de vermouth DEBE incluir texto aclarando que no tiene DO.

### Pendientes de validación

| Decisión | Opciones | Recomendación |
|----------|----------|---------------|
| Productos específicos de bodega | Solo tipos genéricos vs. también productos con nombre comercial | Empezar con tipos genéricos; añadir productos específicos en fase posterior si hay acuerdo de derechos con bodegas |
| Nivel de detalle en maridajes | Genérico ("jamón") vs. específico (recetas) | Intermedio: ingredientes + técnicas de cocina, sin recetas completas |
| Imágenes de productos | Solo genéricas vs. también de marcas | Solo genéricas inicialmente; marcas requieren acuerdo legal |

---

## Estado de verificación de datos

### ✅ Datos CONFIRMADOS (fuentes oficiales)

**Normativa DO (Consejo Regulador):**
- ✅ Graduación alcohólica Fino: 15-18% vol. (típicamente 15%)
- ✅ Graduación alcohólica Oloroso: 17-22% vol. (CORRECCIÓN aplicada)
- ✅ VOS = 20+ años certificados (Amontillado, Oloroso, Palo Cortado, PX)
- ✅ VORS = 30+ años certificados (Amontillado, Oloroso, Palo Cortado, PX)
- ✅ Moscatel NO elegible para VOS/VORS (CORRECCIÓN aplicada)
- ✅ Vinagre de Jerez: crianza 6 meses - 2 años, acidez ≥70 g/L
- ✅ Vinagre Reserva: crianza 2-10 años, acidez ≥70 g/L
- ✅ Vinagre Gran Reserva: crianza 10+ años, acidez ≥80 g/L
- ✅ Vermouth de Jerez NO tiene DO (confirmado)

**Bodegas:**
- ✅ Dios Baco: fundada 1848, ubicación Jerez, líneas de producto verificadas
- ✅ Diez Mérito: ubicación Jerez, gama completa verificada (incluye Manzanilla)
- ✅ Xeranthia: fundada 2017, ubicación Jerez, produce vinos DO + vermouth

### ⚠️ Datos PENDIENTES de verificación

**PRIORIDAD ALTA (bloquean publicación):**
- ⚠️ Brandy de Jerez: tiempos de crianza mínima por categoría (Solera, Reserva, Gran Reserva)
- ⚠️ Bodegas Tradición: año fundación, confirmación líneas de producto

**PRIORIDAD MEDIA (completar antes de Fase 2):**
- ⚠️ Dios Baco: ¿produce Moscatel? ¿produce Vinagre?
- ⚠️ Diez Mérito: año de fundación exacto, ¿produce Moscatel?
- ⚠️ Maestro Sierra: año fundación (¿1832?), confirmación líneas completas
- ⚠️ Bodegas Yuste: año fundación, líneas de producto completas
- ⚠️ Bodegas Hidalgo: año fundación (¿1792?), confirmación productos específicos

**Ver `docs/verificacion-taxonomia.md` para informe completo.**

---

## Próximos pasos

```
Fase 0 (actual)     → Fase 1              → Fase 2              → Fase 3
Taxonomía           → Verificación        → Contenido           → Traducción
                    
[conocimiento-      → [verificacion-      → [conocimiento-      → [localizacion-
 do-jerez]             fuentes]              do-jerez]             i18n]
                    
Taxonomía +         → Contrastar con      → Crear fichas        → Traducir a
esquemas              fuentes oficiales     completas en ES       7 idiomas
```

### ✅ Fase 1: Verificación (COMPLETADA)

**Realizado el 2026-08-28:**
1. ✅ Contraste con fuentes oficiales:
   - ✅ Consejo Regulador DO Jerez (sherry.wine)
   - ✅ Consejo Regulador DOP Vinagre de Jerez (vinagredejerez.org)
   - ✅ Webs oficiales de 3 bodegas (Dios Baco, Diez Mérito, Xeranthia)
   - ⚠️ Pendiente: 4 bodegas (webs no accesibles, requiere contacto directo)
   - ⚠️ Pendiente: Consejo Regulador Brandy de Jerez (web no accesible)

2. ✅ Actualizado `producers-mapping.json` con datos verificados

3. ✅ Generado informe exhaustivo: `docs/verificacion-taxonomia.md`

**Resultado:** Taxonomía mayoritariamente correcta. 3 correcciones aplicadas, datos de brandy pendientes de verificación urgente.

### Fase 2: Contenido
1. Crear fichas completas de los ~15 tipos de producto en español
2. Crear fichas de las 7 bodegas en español
3. Incluir notas de cata, maridajes, servicio

### Fase 3: Traducción
1. `localizacion-i18n` traduce todo el contenido a EN, FR, DE, PT, IT, ZH, JA
2. Revisión de terminología técnica en cada idioma

---

## Estructura de archivos creada

```
docs/
├── FASE-0-RESUMEN.md              ← Este archivo (actualizado)
├── taxonomia-contenido.md         ← Documento completo de taxonomía
├── verificacion-taxonomia.md      ← ✅ NUEVO: Informe de verificación exhaustivo
├── schemas/
│   ├── product-card.schema.json   ← JSON Schema de ficha de producto
│   └── producer-card.schema.json  ← JSON Schema de ficha de bodega
└── data/
    └── producers-mapping.json     ← Mapeo bodegas → productos (actualizado v0.2.0)
```

---

---

## Correcciones aplicadas tras verificación

1. **Oloroso - Graduación alcohólica:** Corregido de "~17-18%" a "17-22% vol."
2. **VOS/VORS - Moscatel:** Confirmado que Moscatel NO es elegible para estas menciones
3. **Xeranthia:** Corregido de "solo vermouth" a "vinos DO + vermouth especializado"

---

*Documento generado por el agente `conocimiento-do-jerez` el 2026-08-28.*  
*Actualizado por el agente `verificacion-fuentes` el 2026-08-28.*  
*Estado: ✅ Fase 0 completada. Listo para Fase 2 (Contenido) con las salvedades indicadas en `verificacion-taxonomia.md`.*
