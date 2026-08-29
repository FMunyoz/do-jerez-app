# Fichas de Producto: Vinos de Jerez

**Versión:** 1.0.0  
**Fecha:** 2026-08-28  
**Autor:** Agente `conocimiento-do-jerez`  
**Estado:** Verificado, listo para traducción (Fase 3)

---

## Resumen

Este directorio contiene las fichas de producto completas para los 12 tipos de vinos de Jerez amparados por las Denominaciones de Origen "Jerez-Xérès-Sherry" y "Manzanilla-Sanlúcar de Barrameda".

Todas las fichas siguen el esquema definido en `docs/schemas/product-card.schema.json` y contienen únicamente contenido en **español** (idioma base). La traducción a los 7 idiomas restantes (en, fr, de, pt, it, zh, ja) se realizará en la Fase 3 por el agente `localizacion-i18n`.

---

## Índice de fichas

### Vinos Generosos (secos)

| Archivo | Tipo | DO | Crianza | Graduación |
|---------|------|-----|---------|------------|
| `fino.json` | Fino | Jerez-Xérès-Sherry | Biológica | 15-18% vol. |
| `manzanilla.json` | Manzanilla | Manzanilla-Sanlúcar de Barrameda | Biológica | 15-18% vol. |
| `amontillado.json` | Amontillado | Jerez-Xérès-Sherry | Mixta (bio + oxi) | 16-22% vol. |
| `oloroso.json` | Oloroso | Jerez-Xérès-Sherry | Oxidativa | 17-22% vol. |
| `palo-cortado.json` | Palo Cortado | Jerez-Xérès-Sherry | Mixta (bio breve + oxi) | 17-22% vol. |

### Vinos Dulces Naturales

| Archivo | Tipo | DO | Uva | Graduación |
|---------|------|-----|-----|------------|
| `pedro-ximenez.json` | Pedro Ximénez (PX) | Jerez-Xérès-Sherry | Pedro Ximénez pasificada | 15-22% vol. |
| `moscatel.json` | Moscatel | Jerez-Xérès-Sherry | Moscatel de Alejandría pasificada | 15-22% vol. |

### Vinos Generosos de Licor

| Archivo | Tipo | DO | Base | Dulzor |
|---------|------|-----|------|--------|
| `cream.json` | Cream | Jerez-Xérès-Sherry | Oloroso + PX | Dulce (>115 g/L) |
| `medium.json` | Medium | Jerez-Xérès-Sherry | Amontillado + dulce | Semidulce (5-115 g/L) |
| `pale-cream.json` | Pale Cream | Jerez-Xérès-Sherry | Fino + MCR | Dulce (45-115 g/L) |

### Menciones Especiales de Edad

| Archivo | Mención | Edad mínima | Tipos aplicables |
|---------|---------|-------------|------------------|
| `vos.json` | VOS (Vinum Optimum Signatum) | 20+ años | Amontillado, Oloroso, Palo Cortado, PX |
| `vors.json` | VORS (Vinum Optimum Rare Signatum) | 30+ años | Amontillado, Oloroso, Palo Cortado, PX |

---

## Notas de contenido

### Datos verificados vs. editoriales

Cada ficha distingue claramente entre:

1. **Datos normativos verificados:** Graduación alcohólica, tiempos de crianza mínimos, tipos de uva, clasificaciones oficiales. Estos datos han sido contrastados contra fuentes del Consejo Regulador (ver `docs/verificacion-taxonomia.md`).

2. **Contenido editorial `[EDITORIAL]`:** Sugerencias de maridaje, técnicas de cocina, usos creativos. Este contenido refleja el conocimiento profesional de sommelier pero no está regulado por normativa. Se marca explícitamente para distinguirlo.

### Estructura de cada ficha

Cada archivo JSON contiene:

- **Identificación:** `id` (UUID), `slug`, `category`, `type`
- **DO:** Denominación de Origen que ampara el producto
- **i18n.es:** Contenido localizado en español
  - `name`: Nombre del tipo
  - `shortDescription`: Descripción breve (max 280 caracteres)
  - `fullDescription`: Descripción completa
  - `tastingNotes`: Notas de cata (appearance, nose, palate)
  - `pairings`: Maridajes (dishes, cuisineTechniques, ingredients)
  - `serviceNotes`: Notas de servicio para sommelier
- **technical:** Datos técnicos (alcohol, azúcar, crianza, uvas)
- **service:** Servicio (temperatura, copa, conservación)
- **meta:** Metadatos (fechas, fuentes, estado)
- **relations:** Relaciones con otros productos
- **sherry:** Datos específicos de vinos de Jerez

### Temperatura de servicio (resumen)

| Tipo | Temperatura |
|------|-------------|
| Fino, Manzanilla, Pale Cream | 6-8°C (muy frío) |
| Moscatel | 10-12°C |
| Medium | 10-12°C |
| Amontillado, Cream, PX | 12-14°C |
| Oloroso, Palo Cortado | 14-16°C |
| VOS | 14-18°C |
| VORS | 16-20°C |

### Conservación tras apertura (resumen)

| Tipo | Conservación |
|------|--------------|
| Manzanilla | Mismo día (óptimo) |
| Fino, Pale Cream | 1-2 días |
| Amontillado, Medium | Semanas |
| Oloroso, Palo Cortado, Cream | Meses |
| PX, Moscatel, VOS, VORS | Años (prácticamente indefinido) |

---

## Validación de esquema

Todas las fichas han sido creadas siguiendo `product-card.schema.json`. Para validar:

```bash
# Usando ajv-cli (npm install -g ajv-cli)
ajv validate -s docs/schemas/product-card.schema.json -d "docs/data/products/sherry/*.json"
```

---

## Próximos pasos

1. **Fase 3 - Traducción:** El agente `localizacion-i18n` traducirá el contenido a los 7 idiomas restantes.

2. **Fase 4 - Assets:** El agente `imagenes-assets` asignará imágenes genéricas (no de marca) a cada tipo.

3. **Fase 5 - Relaciones:** Completar el campo `relations.producers` con los IDs de bodegas una vez verificados.

4. **Revisión continua:** El agente `verificacion-fuentes` revisará periódicamente los datos técnicos contra actualizaciones del Consejo Regulador.

---

## Fuentes de verificación

- Consejo Regulador DO Jerez-Xérès-Sherry: https://www.sherry.wine
- Consejo Regulador DO Manzanilla-Sanlúcar de Barrameda: https://www.sherry.wine
- Documento de verificación: `docs/verificacion-taxonomia.md`

---

## Notas importantes

1. **VOS/VORS y Moscatel:** Según la verificación realizada, las menciones VOS y VORS **NO aplican a Moscatel**, solo a Amontillado, Oloroso, Palo Cortado y Pedro Ximénez.

2. **Manzanilla Pasada:** No se ha creado ficha separada para Manzanilla Pasada. Se menciona en la ficha de Manzanilla como variante de crianza prolongada. Evaluar si requiere ficha propia en futuras iteraciones.

3. **Fino "en rama":** No se ha creado ficha separada. Se menciona en la ficha de Fino. El campo `sherry.enRama` permite marcar productos específicos como "en rama".

4. **Indicaciones de edad 12 y 15 años:** No se han creado fichas separadas. Son menciones menos formales que VOS/VORS. Evaluar inclusión en futuras iteraciones.

---

*Documento generado por el agente `conocimiento-do-jerez` el 2026-08-28*
