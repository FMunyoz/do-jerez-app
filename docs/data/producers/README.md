# Fichas de Bodegas — App DO Jerez-Xérès-Sherry

**Versión:** 1.0.0  
**Fecha:** 2026-08-28  
**Autor:** Agente `conocimiento-do-jerez`  
**Estado:** Verificadas y listas para traducción

---

## Índice de bodegas

| Bodega | Archivo | Ciudad | Fundación | Estado | DO |
|--------|---------|--------|-----------|--------|-----|
| Dios Baco | `dios-baco.json` | Jerez de la Frontera | 1848 | Verificada | Jerez-Xérès-Sherry |
| Diez Mérito | `diez-merito.json` | Jerez de la Frontera | [Pendiente] | Verificada | Jerez-Xérès-Sherry |
| Xeranthia Artisan Wines | `xeranthia.json` | Jerez de la Frontera | 2017 | Verificada | Jerez-Xérès-Sherry |

---

## Estado de verificación por bodega

### Dios Baco

**Estado:** `verified` (parcialmente verificado)  
**Fuente:** palominoyvergara.com  
**Fecha verificación:** 2026-08-28

| Dato | Estado |
|------|--------|
| Año de fundación (1848) | Confirmado |
| Ubicación (Jerez) | Confirmado |
| Vinos de Jerez (Fino, Fino en Rama, Amontillado, Oloroso, Palo Cortado, PX, Cream) | Confirmado |
| Brandy de Jerez | Confirmado |
| Vermouth | Confirmado |
| Moscatel | Pendiente de verificar |
| Vinagre de Jerez | Pendiente de verificar |

---

### Diez Mérito

**Estado:** `verified` (parcialmente verificado)  
**Fuente:** diezmerito.com  
**Fecha verificación:** 2026-08-28

| Dato | Estado |
|------|--------|
| Año de fundación | **Pendiente** (web indica "histórica", no año exacto) |
| Ubicación (Jerez, Calle Clavel) | Confirmado |
| Vinos de Jerez (gama completa incluyendo Manzanilla) | Confirmado |
| Líneas VORS (Amontillado Fino Imperial, Oloroso Victoria Regina, PX Vieja Solera) | Confirmado |
| Brandy de Jerez (Brandys Mérito) | Confirmado |
| Vinagre de Jerez | Confirmado |
| Vermouth | Confirmado |
| Moscatel | Pendiente de verificar |

---

### Xeranthia Artisan Wines

**Estado:** `verified` (completamente verificado)  
**Fuente:** xeranthia.com  
**Fecha verificación:** 2026-08-28

| Dato | Estado |
|------|--------|
| Año de fundación (2017) | Confirmado |
| Ubicación (Jerez, C/ Camino Cruz del Canto) | Confirmado |
| Fundador (Antonio José Bustillo Pérez) | Confirmado |
| Vinos de Jerez con DO (Oloroso, PX, Cream) | Confirmado |
| Vermouth artesanal (Blanco, Rojo, Reserva) | Confirmado |
| Viñedo propio (4 ha, Pago de Añina) | Confirmado |

**Nota importante:** Xeranthia fue corregida respecto a la taxonomía inicial. La bodega SÍ produce vinos de Jerez con DO, aunque su producto principal es el vermouth (sin DO).

---

## Resumen de líneas de producto

| Bodega | Sherry DO | Brandy | Vinagre | Vermouth (sin DO) |
|--------|-----------|--------|---------|-------------------|
| Dios Baco | Fino, Fino en Rama, Amontillado, Oloroso, Palo Cortado, PX, Cream | Solera Reserva, Solera Gran Reserva | — | Rojo |
| Diez Mérito | Manzanilla, Fino, Amontillado, Palo Cortado, Oloroso, Cream, Medium, Pale Cream, PX | Solera, Solera Reserva, Solera Gran Reserva | Vinagre de Jerez | Rojo |
| Xeranthia | Oloroso, PX, Cream | — | — | Blanco, Rojo, Reserva |

---

## Notas importantes

### Sobre el vermouth

> **El vermouth de Jerez NO tiene Denominación de Origen.**
> 
> Todas las bodegas de este directorio producen vermouth elaborado con vino de Jerez como base, pero el vermouth como categoría de producto no está amparado por ninguna DO. Esta distinción debe quedar siempre clara en la app.

### Sobre el brandy

Las líneas de brandy de Dios Baco y Diez Mérito están marcadas como "en desarrollo" en cuanto a verificación detallada de categorías específicas. Los tiempos de crianza mínima del Brandy de Jerez requieren verificación con el Consejo Regulador del Brandy de Jerez.

### Sobre Xeranthia

Xeranthia es un caso especial:
- **Producto principal:** Vermouth artesanal (sin DO)
- **También produce:** Vinos de Jerez con DO (Oloroso, PX, Cream)
- Es la única bodega del directorio cuyo producto estrella no tiene DO

---

## Próximos pasos

1. **Traducción:** El agente `localizacion-i18n` debe traducir las fichas a los 7 idiomas restantes (en, fr, de, pt, it, zh, ja)

2. **Imágenes:** El agente `imagenes-assets` debe obtener imágenes con derechos verificados para cada bodega

3. **Datos pendientes:**
   - Año de fundación de Diez Mérito
   - Verificar si Dios Baco produce Moscatel y/o Vinagre
   - Verificar si Diez Mérito produce Moscatel
   - Información de visitas para las 3 bodegas

4. **Bodegas adicionales:** Quedan pendientes de verificación para crear fichas:
   - Bodegas Tradición (Jerez) — requiere contacto directo
   - Bodega Maestro Sierra (Jerez) — web no accesible
   - Bodegas Yuste (Sanlúcar) — web no accesible
   - Bodegas Hidalgo - La Gitana (Sanlúcar) — web no accesible

---

## Esquema de datos

Todas las fichas siguen el esquema definido en:
```
docs/schemas/producer-card.schema.json
```

Los datos base provienen de:
```
docs/data/producers-mapping.json (v0.2.0)
```

La verificación se documenta en:
```
docs/verificacion-taxonomia.md
```

---

*Documento generado por el agente `conocimiento-do-jerez` el 2026-08-28*
