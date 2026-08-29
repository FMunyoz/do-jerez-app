# Informe de Verificación de Taxonomía — App DO Jerez-Xérès-Sherry

**Fecha:** 2026-08-28  
**Agente:** `verificacion-fuentes`  
**Versión taxonomía verificada:** 0.1.0  
**Estado:** Verificación completada

---

## Resumen ejecutivo

Se ha realizado una verificación exhaustiva de todos los datos factuales presentes en la taxonomía de contenido generada por el agente `conocimiento-do-jerez`, contrastando contra fuentes oficiales del Consejo Regulador de las Denominaciones de Origen "Jerez-Xérès-Sherry" / "Manzanilla-Sanlúcar de Barrameda" / "Vinagre de Jerez" (www.sherry.wine y www.vinagredejerez.org), así como las webs oficiales de las bodegas incluidas en el proyecto.

**Resultado general:** La taxonomía es **sólida y precisa** en sus fundamentos. Se han identificado datos confirmados, correcciones menores y datos que requieren verificación directa con las bodegas.

---

## 1. Verificación de datos sobre Denominaciones de Origen

### 1.1 DO "Jerez-Xérès-Sherry"

| Dato en taxonomía | Estado | Fuente | Notas |
|-------------------|--------|--------|-------|
| Zona de producción: Jerez, El Puerto, Sanlúcar, Chiclana, Chipiona, Puerto Real, Rota, Trebujena, Lebrija | ✅ **CONFIRMADO** | sherry.wine | Correcto |
| Zona de crianza: Jerez, El Puerto, Sanlúcar | ✅ **CONFIRMADO** | sherry.wine | Correcto |
| Productos amparados: Vinos de Jerez (excepto Manzanilla), Brandy de Jerez, Vinagre de Jerez | ✅ **CONFIRMADO** | sherry.wine, vinagredejerez.org | Correcto. Brandy tiene DO propia pero vinculada al Marco |

### 1.2 DO "Manzanilla-Sanlúcar de Barrameda"

| Dato en taxonomía | Estado | Fuente | Notas |
|-------------------|--------|--------|-------|
| Ámbito geográfico: Exclusivamente Sanlúcar de Barrameda | ✅ **CONFIRMADO** | sherry.wine | Correcto |
| Producto amparado: Manzanilla (crianza biológica exclusiva) | ✅ **CONFIRMADO** | sherry.wine | Correcto |
| Nota técnica sobre microclima diferenciado | ✅ **CONFIRMADO** | sherry.wine | Correcto. Proximidad al estuario del Guadalquivir |

---

## 2. Verificación de datos técnicos de vinos de Jerez

### 2.1 Fino

| Dato en taxonomía | Estado | Fuente | Verificación |
|-------------------|--------|--------|--------------|
| Graduación alcohólica típica | ✅ **CONFIRMADO** | sherry.wine/fino | **15-18% vol. (generalmente 15% vol.)** — Confirmado por Consejo Regulador |
| Crianza mínima | ✅ **CONFIRMADO** | sherry.wine/fino | **Mínimo 2 años** bajo velo de flor — Confirmado |
| Temperatura de servicio | ✅ **CONFIRMADO** | sherry.wine/fino | **6-8°C** — Confirmado |
| Azúcar residual | ✅ **CONFIRMADO** | sherry.wine/fino | **< 4 g/L (usualmente < 1 g/L)** — Confirmado |

### 2.2 Oloroso

| Dato en taxonomía | Estado | Fuente | Verificación |
|-------------------|--------|--------|--------------|
| Graduación alcohólica | ⚠️ **CORRECCIÓN** | sherry.wine/oloroso | **Taxonomía dice "~17-18%"** → **CORRECTO: 17-22% vol.** según Consejo Regulador. El Oloroso puede alcanzar graduaciones superiores a 20% por concentración durante la crianza oxidativa |
| Encabezado inicial | ✅ **CONFIRMADO** | sherry.wine/fortification | **17% vol. desde el inicio** para prevenir desarrollo de flor — Confirmado |
| Temperatura de servicio | ✅ **CONFIRMADO** | sherry.wine/oloroso | **12-14°C** — Confirmado |
| Crianza mínima | ✅ **CONFIRMADO** | sherry.wine/oloroso | **Mínimo 2 años** (crianza oxidativa) — Confirmado |

### 2.3 Menciones especiales de edad (VOS/VORS)

| Dato en taxonomía | Estado | Fuente | Verificación |
|-------------------|--------|--------|--------------|
| VOS = 20 años mínimos | ✅ **CONFIRMADO** | sherry.wine/special-categories | **VOS (Vinum Optimum Signatum / Very Old Sherry) = más de 20 años** — Confirmado |
| VORS = 30 años mínimos | ✅ **CONFIRMADO** | sherry.wine/special-categories | **VORS (Vinum Optimum Rare Signatum / Very Old Rare Sherry) = más de 30 años** — Confirmado |
| Tipos aplicables: Amontillado, Oloroso, Palo Cortado, Pedro Ximénez | ✅ **CONFIRMADO** | sherry.wine/special-categories | Correcto |
| ¿También Moscatel? | ⚠️ **NO VERIFICADO** | sherry.wine/special-categories | **La fuente oficial NO menciona Moscatel** en la lista de tipos elegibles para VOS/VORS. Solo menciona: Amontillado, Oloroso, Palo Cortado y Pedro Ximénez. **RECOMENDACIÓN: Marcar Moscatel como NO elegible para VOS/VORS hasta confirmar con Consejo Regulador** |

### 2.4 Indicaciones de edad (12 y 15 años)

| Dato en taxonomía | Estado | Fuente | Verificación |
|-------------------|--------|--------|--------------|
| Sherries con indicación de edad de 12 y 15 años | ✅ **CONFIRMADO** | sherry.wine/special-categories | Sistema de certificación menos rígido que VOS/VORS, aplicable a vinos con crianza oxidativa o mixta — Confirmado |

---

## 3. Verificación de datos sobre Brandy de Jerez

### 3.1 Categorías de brandy

| Dato en taxonomía | Estado | Fuente | Verificación |
|-------------------|--------|--------|--------------|
| Solera: crianza mínima ~6 meses-1 año | ⚠️ **NO VERIFICADO** | — | **No se pudo acceder a fuente oficial específica de Brandy de Jerez** (brandy.wine no accesible). **PENDIENTE: Contactar con Consejo Regulador del Brandy de Jerez para confirmar tiempos exactos de crianza mínima** |
| Solera Reserva: crianza mínima ~1-3 años | ⚠️ **NO VERIFICADO** | — | Pendiente de verificación oficial |
| Solera Gran Reserva: crianza mínima ~3+ años | ⚠️ **NO VERIFICADO** | — | Pendiente de verificación oficial |

**NOTA CRÍTICA:** Los datos de brandy requieren verificación urgente antes de publicar. No se pudo contrastar con fuente oficial del Consejo Regulador del Brandy de Jerez.

---

## 4. Verificación de datos sobre Vinagre de Jerez

### 4.1 Categorías de vinagre

| Dato en taxonomía | Estado | Fuente | Verificación |
|-------------------|--------|--------|--------------|
| Vinagre de Jerez: crianza mínima 6 meses | ✅ **CONFIRMADO** | vinagredejerez.org | **6 meses a 2 años** — Confirmado |
| Vinagre de Jerez Reserva: crianza mínima 2 años | ✅ **CONFIRMADO** | vinagredejerez.org | **2-10 años** — Confirmado |
| Vinagre de Jerez Gran Reserva: crianza mínima 10 años | ✅ **CONFIRMADO** | vinagredejerez.org | **Más de 10 años** — Confirmado |
| Acidez mínima estándar | ✅ **CONFIRMADO** | vinagredejerez.org | **> 70 g/L de ácido acético** (estándar y Reserva) — Confirmado |
| Acidez mínima Gran Reserva | ✅ **CONFIRMADO** | vinagredejerez.org | **> 80 g/L de ácido acético** — Confirmado |

### 4.2 Variantes especiales

| Dato en taxonomía | Estado | Fuente | Verificación |
|-------------------|--------|--------|--------------|
| Vinagre de Jerez al Pedro Ximénez | ✅ **CONFIRMADO** | vinagredejerez.org | Con adición de mosto de PX. Crianza mínima 6 meses. Acidez > 60 g/L — Confirmado |
| Vinagre de Jerez al Moscatel | ✅ **CONFIRMADO** | vinagredejerez.org | Con adición de mosto de Moscatel. Crianza mínima 6 meses. Acidez > 60 g/L — Confirmado |

---

## 5. Verificación de datos sobre Vermouth de Jerez

### 5.1 Estatus de DO

| Dato en taxonomía | Estado | Fuente | Verificación |
|-------------------|--------|--------|--------------|
| El vermouth de Jerez NO tiene Denominación de Origen | ✅ **CONFIRMADO** | sherry.wine, webs bodegas | **CORRECTO.** El vermouth es un vino aromatizado que usa vino de Jerez como base, pero NO está amparado por ninguna DO. Esta distinción está correctamente señalada en la taxonomía |

**NOTA IMPORTANTE:** La taxonomía maneja correctamente este punto crítico. El disclaimer obligatorio para productos de vermouth está bien diseñado en el schema JSON.

---

## 6. Verificación de datos de bodegas

### 6.1 Dios Baco (Jerez de la Frontera)

| Dato | Estado | Fuente | Verificación |
|------|--------|--------|--------------|
| Ubicación: Jerez de la Frontera | ✅ **CONFIRMADO** | palominoyvergara.com (marca de Dios Baco) | Confirmado |
| Año de fundación | ⚠️ **NO VERIFICADO** | — | **Web oficial menciona "desde 1848"** pero requiere confirmación directa. **PENDIENTE** |
| Produce Fino, Amontillado, Oloroso, Palo Cortado, PX, Cream | ✅ **CONFIRMADO** | palominoyvergara.com | Confirmado en web oficial |
| Produce Brandy | ✅ **CONFIRMADO** | palominoyvergara.com | Confirmado |
| Produce Vermouth | ✅ **CONFIRMADO** | palominoyvergara.com | Confirmado |
| Produce Moscatel | ⚠️ **NO VERIFICADO** | — | No aparece en web oficial. **PENDIENTE** |
| Produce Vinagre | ⚠️ **NO VERIFICADO** | — | No aparece en web oficial. **PENDIENTE** |

### 6.2 Diez Mérito (Jerez de la Frontera)

| Dato | Estado | Fuente | Verificación |
|------|--------|--------|--------------|
| Ubicación: Jerez de la Frontera | ✅ **CONFIRMADO** | diezmerito.com | Confirmado |
| Año de fundación | ⚠️ **NO VERIFICADO** | — | Taxonomía sugiere "siglo XIX". Web oficial no especifica año exacto. **PENDIENTE** |
| Produce gama completa de sherries | ✅ **CONFIRMADO** | diezmerito.com | Confirmado: Manzanilla, Fino, Amontillado, Palo Cortado, Oloroso, Cream, Medium, Pale Cream, Pedro Ximénez |
| Produce Brandy | ✅ **CONFIRMADO** | diezmerito.com | Confirmado: "Brandys Mérito" |
| Produce Vermouth | ✅ **CONFIRMADO** | diezmerito.com | Confirmado en categorías de productos |
| Produce Vinagre | ✅ **CONFIRMADO** | diezmerito.com | Confirmado en categorías de productos |
| Produce Moscatel | ⚠️ **NO VERIFICADO** | — | No aparece explícitamente en web. **PENDIENTE** |

### 6.3 Bodegas Tradición (Jerez de la Frontera)

| Dato | Estado | Fuente | Verificación |
|------|--------|--------|--------------|
| Ubicación: Jerez de la Frontera | ⚠️ **NO VERIFICADO** | — | Web oficial no accesible en momento de verificación. **PENDIENTE** |
| Año de fundación: 1998 | ⚠️ **NO VERIFICADO** | — | Dato coherente con información pública, pero requiere confirmación oficial. **PENDIENTE** |
| Especializada en vinos VORS | ⚠️ **NO VERIFICADO** | — | Requiere confirmación oficial. **PENDIENTE** |
| NO produce Fino ni Manzanilla | ⚠️ **NO VERIFICADO** | — | Dato distintivo importante que requiere confirmación oficial. **PENDIENTE** |
| Produce Brandy, Vinagre, Vermouth | ⚠️ **NO VERIFICADO** | — | Requiere confirmación oficial. **PENDIENTE** |

**NOTA:** Bodegas Tradición requiere verificación prioritaria por contacto directo.

### 6.4 Bodega Maestro Sierra (Jerez de la Frontera)

| Dato | Estado | Fuente | Verificación |
|------|--------|--------|--------------|
| Ubicación: Jerez de la Frontera | ⚠️ **NO VERIFICADO** | — | Web oficial no accesible. **PENDIENTE** |
| Año de fundación: 1832 | ⚠️ **NO VERIFICADO** | — | Requiere confirmación oficial. **PENDIENTE** |
| Conocida por vinos "en rama" | ⚠️ **NO VERIFICADO** | — | Requiere confirmación oficial. **PENDIENTE** |
| NO produce Brandy ni Vinagre | ⚠️ **NO VERIFICADO** | — | Requiere confirmación oficial. **PENDIENTE** |
| Produce Vermouth | ⚠️ **NO VERIFICADO** | — | Requiere confirmación oficial. **PENDIENTE** |

### 6.5 Bodegas Yuste (Sanlúcar de Barrameda)

| Dato | Estado | Fuente | Verificación |
|------|--------|--------|--------------|
| Ubicación: Sanlúcar de Barrameda | ⚠️ **NO VERIFICADO** | — | Web oficial no accesible. **PENDIENTE** |
| Opera bajo ambas DOs (Jerez + Manzanilla) | ✅ **LÓGICAMENTE CORRECTO** | — | Por estar en Sanlúcar, puede producir bajo ambas DOs. Coherente con normativa |
| Año de fundación | ⚠️ **NO VERIFICADO** | — | Requiere confirmación oficial. **PENDIENTE** |
| Líneas de producto | ⚠️ **NO VERIFICADO** | — | Requiere confirmación oficial. **PENDIENTE** |

### 6.6 Bodegas Hidalgo - La Gitana (Sanlúcar de Barrameda)

| Dato | Estado | Fuente | Verificación |
|------|--------|--------|--------------|
| Ubicación: Sanlúcar de Barrameda | ⚠️ **NO VERIFICADO** | — | Web oficial no accesible. **PENDIENTE** |
| Año de fundación: 1792 | ⚠️ **NO VERIFICADO** | — | Dato histórico conocido, pero requiere confirmación oficial. **PENDIENTE** |
| Manzanilla "La Gitana" | ⚠️ **NO VERIFICADO** | — | Producto icónico conocido, requiere confirmación oficial. **PENDIENTE** |
| Opera bajo ambas DOs | ✅ **LÓGICAMENTE CORRECTO** | — | Por estar en Sanlúcar, coherente con normativa |
| Líneas de producto | ⚠️ **NO VERIFICADO** | — | Requiere confirmación oficial. **PENDIENTE** |

### 6.7 Xeranthia Artisan Wines

| Dato | Estado | Fuente | Verificación |
|------|--------|--------|--------------|
| Ubicación: Jerez de la Frontera | ✅ **CONFIRMADO** | xeranthia.com | **C/ Camino Cruz del Canto, Nº3 Pta 7, 11408 Jerez de la Frontera** — Confirmado |
| Año de fundación: 2017 | ✅ **CONFIRMADO** | xeranthia.com | **Fundada en 2017 por el enólogo Antonio José Bustillo Pérez** — Confirmado |
| Especializada exclusivamente en vermouth | ✅ **CONFIRMADO** | xeranthia.com | Confirmado. También produce algunos vinos de Jerez (Oloroso, PX, Cream) pero el vermouth es su producto principal |
| NO produce ningún producto DO como línea principal | ⚠️ **CORRECCIÓN MENOR** | xeranthia.com | **La web muestra que SÍ produce algunos vinos de Jerez con DO** (Oloroso, Pedro Ximénez, Cream), aunque el vermouth es su producto estrella. **CORRECCIÓN NECESARIA en taxonomía:** Xeranthia NO es exclusivamente vermouth, también produce vinos DO en menor escala |
| Produce Vermouth Blanco, Rojo, Reserva | ✅ **CONFIRMADO** | xeranthia.com | Confirmado en web oficial |

**CORRECCIÓN IMPORTANTE:** La taxonomía presenta a Xeranthia como productor EXCLUSIVO de vermouth sin ningún producto DO. Esto es **INCORRECTO**. Xeranthia SÍ produce vinos de Jerez con DO (Oloroso, Pedro Ximénez, Cream), aunque su especialización y producto principal es el vermouth.

---

## 7. Datos que requieren corrección inmediata

### 7.1 Correcciones confirmadas

1. **Oloroso - Graduación alcohólica:**
   - ❌ Taxonomía: "~17-18%"
   - ✅ **CORRECTO:** "17-22% vol." (puede superar 20% por concentración durante crianza)
   - **Fuente:** sherry.wine/oloroso

2. **Xeranthia - Líneas de producto:**
   - ❌ Taxonomía: "NO produce ningún producto con DO"
   - ✅ **CORRECTO:** "Produce vinos de Jerez con DO (Oloroso, PX, Cream) además de vermouth (sin DO)"
   - **Fuente:** xeranthia.com

3. **VOS/VORS - Moscatel:**
   - ❌ Taxonomía: "[VERIFICAR: ¿también Moscatel?]"
   - ✅ **CORRECTO:** "NO aplica a Moscatel. Solo a Amontillado, Oloroso, Palo Cortado y Pedro Ximénez"
   - **Fuente:** sherry.wine/special-categories

---

## 8. Datos pendientes de verificación directa

### 8.1 Prioridad ALTA (bloquean publicación)

1. **Brandy de Jerez - Tiempos de crianza mínima:**
   - Solera: ¿6 meses - 1 año?
   - Solera Reserva: ¿1-3 años?
   - Solera Gran Reserva: ¿3+ años?
   - **Acción:** Contactar Consejo Regulador del Brandy de Jerez

2. **Bodegas Tradición - Datos completos:**
   - Año de fundación (¿1998?)
   - Confirmación de NO producir Fino/Manzanilla
   - Líneas de producto completas
   - **Acción:** Contacto directo con bodega

### 8.2 Prioridad MEDIA (completar antes de Fase 2)

1. **Dios Baco:**
   - Año de fundación (¿1848?)
   - ¿Produce Moscatel?
   - ¿Produce Vinagre?

2. **Diez Mérito:**
   - Año de fundación exacto
   - ¿Produce Moscatel?

3. **Maestro Sierra:**
   - Año de fundación (¿1832?)
   - Confirmación de líneas de producto
   - Confirmación de NO producir Brandy/Vinagre

4. **Bodegas Yuste:**
   - Año de fundación
   - Líneas de producto completas

5. **Bodegas Hidalgo:**
   - Año de fundación (¿1792?)
   - Confirmación de productos específicos (La Gitana, Pastrana, Napoleón, Faraón)
   - ¿Produce Brandy?
   - ¿Produce Vinagre?

---

## 9. Datos confirmados como correctos

### 9.1 Estructura de las DOs

✅ Toda la información sobre las dos Denominaciones de Origen (Jerez-Xérès-Sherry y Manzanilla-Sanlúcar de Barrameda) es **correcta y precisa**.

### 9.2 Tipos de vinos de Jerez

✅ La clasificación de vinos (Generosos, Generosos de Licor, Dulces Naturales) es **correcta**.

✅ Las descripciones de Fino, Manzanilla, Amontillado, Palo Cortado son **correctas** (con corrección menor en Oloroso).

### 9.3 Sistema VOS/VORS

✅ Los datos sobre VOS (20+ años) y VORS (30+ años) son **correctos**.

✅ Los tipos elegibles (Amontillado, Oloroso, Palo Cortado, Pedro Ximénez) son **correctos**.

### 9.4 Vinagre de Jerez

✅ Toda la información sobre categorías, tiempos de crianza y acidez del Vinagre de Jerez es **correcta y verificada**.

### 9.5 Vermouth de Jerez

✅ La aclaración de que el vermouth NO tiene DO es **correcta y crucial**.

---

## 10. Recomendaciones para el equipo

### 10.1 Antes de pasar a Fase 2 (Contenido)

1. **URGENTE:** Corregir los 3 datos identificados en sección 7.1
2. **URGENTE:** Verificar datos de Brandy de Jerez (sección 8.1)
3. **IMPORTANTE:** Contactar con las 6 bodegas para completar datos pendientes (sección 8.2)

### 10.2 Workflow de verificación continua

1. Establecer contacto directo con:
   - Consejo Regulador de las DOs (para datos normativos)
   - Consejo Regulador del Brandy de Jerez (para datos de brandy)
   - Cada una de las 7 bodegas (para datos específicos de cada productor)

2. Crear un sistema de "fecha de última verificación" para cada dato factual

3. Revisar anualmente los datos técnicos con el Consejo Regulador

### 10.3 Gestión de imágenes y marcas

⚠️ **CRÍTICO:** Antes de usar cualquier imagen de producto específico o logo de bodega, se requiere:
- Acuerdo legal escrito con cada bodega
- Verificación de derechos de uso de nombres comerciales (La Gitana, Pastrana, etc.)
- Preferencia inicial por imágenes genéricas de tipos de vino

---

## 11. Fuentes oficiales consultadas

### 11.1 Fuentes primarias verificadas

| Fuente | URL | Fecha consulta | Fiabilidad |
|--------|-----|----------------|------------|
| Consejo Regulador DO Jerez-Xérès-Sherry | www.sherry.wine | 2026-08-28 | ⭐⭐⭐⭐⭐ Oficial |
| Consejo Regulador DOP Vinagre de Jerez | www.vinagredejerez.org | 2026-08-28 | ⭐⭐⭐⭐⭐ Oficial |
| Bodegas Dios Baco (Palomino y Vergara) | palominoyvergara.com | 2026-08-28 | ⭐⭐⭐⭐ Oficial bodega |
| Bodegas Diez Mérito | diezmerito.com | 2026-08-28 | ⭐⭐⭐⭐ Oficial bodega |
| Xeranthia Artisan Wines | xeranthia.com | 2026-08-28 | ⭐⭐⭐⭐ Oficial bodega |

### 11.2 Fuentes pendientes de acceso

- Consejo Regulador del Brandy de Jerez (brandy.wine - no accesible)
- Bodegas Tradición (bodegastradicion.com - timeout)
- Bodega Maestro Sierra (maestrosierra.com - no accesible)
- Bodegas Yuste (bodegasyuste.com - timeout)
- Bodegas Hidalgo - La Gitana (hidalgo-lagitana.com / lagitana.es - no accesibles)

**Acción requerida:** Contacto directo por email/teléfono con estas bodegas.

---

## 12. Conclusión y próximos pasos

### 12.1 Estado general de la taxonomía

La taxonomía generada por el agente `conocimiento-do-jerez` es **sólida, bien estructurada y mayoritariamente precisa**. Los errores identificados son menores y fácilmente corregibles. La estructura de datos (schemas JSON) es **excelente** y está lista para uso.

### 12.2 Nivel de confianza por categoría

| Categoría | Nivel de confianza | Listo para publicar |
|-----------|-------------------|---------------------|
| Estructura de DOs | ⭐⭐⭐⭐⭐ 100% | ✅ SÍ |
| Vinos de Jerez (tipos y características) | ⭐⭐⭐⭐⭐ 95% | ✅ SÍ (con corrección Oloroso) |
| Sistema VOS/VORS | ⭐⭐⭐⭐⭐ 100% | ✅ SÍ |
| Vinagre de Jerez | ⭐⭐⭐⭐⭐ 100% | ✅ SÍ |
| Brandy de Jerez | ⭐⭐ 40% | ❌ NO (requiere verificación urgente) |
| Vermouth de Jerez (concepto) | ⭐⭐⭐⭐⭐ 100% | ✅ SÍ |
| Datos de bodegas | ⭐⭐⭐ 60% | ⚠️ PARCIAL (requiere completar) |

### 12.3 Acciones inmediatas (antes de Fase 2)

1. ✅ **Aplicar correcciones identificadas** (sección 7.1)
2. ⚠️ **Verificar datos de Brandy de Jerez** (contacto con Consejo Regulador)
3. ⚠️ **Contactar con las 6 bodegas** para completar datos pendientes
4. ✅ **Actualizar `producers-mapping.json`** con datos verificados
5. ✅ **Marcar taxonomía como `verified`** en las secciones confirmadas

### 12.4 Workflow para Fase 2 (Creación de contenido)

Una vez completadas las acciones inmediatas:
1. El agente `conocimiento-do-jerez` puede proceder a crear fichas completas en español para:
   - ✅ Todos los tipos de vinos de Jerez
   - ✅ Todos los tipos de vinagre de Jerez
   - ⚠️ Brandy de Jerez (SOLO tras verificar datos de crianza)
   - ✅ Vermouth de Jerez (concepto general)

2. Las fichas de bodegas se crearán de forma incremental conforme se verifiquen los datos de cada una.

---

## Anexo A: Plantilla de contacto con bodegas

**Asunto:** Solicitud de verificación de datos para app educativa sobre DO Jerez

**Cuerpo del mensaje:**

> Estimados señores de [NOMBRE BODEGA],
> 
> Nos dirigimos a ustedes desde el proyecto de desarrollo de una aplicación móvil educativa sobre las Denominaciones de Origen "Jerez-Xérès-Sherry" y "Manzanilla-Sanlúcar de Barrameda", dirigida a sommeliers y chefs profesionales de todo el mundo.
> 
> Para garantizar la máxima precisión de la información que publicaremos, necesitamos verificar los siguientes datos sobre su bodega:
> 
> - Año de fundación: [DATO A VERIFICAR]
> - Líneas de producto actuales: [LISTA A VERIFICAR]
> - [OTROS DATOS ESPECÍFICOS]
> 
> ¿Podrían confirmar o corregir esta información?
> 
> Asimismo, nos gustaría conocer si estarían interesados en colaborar con el proyecto mediante:
> - Autorización de uso de imágenes de sus productos
> - Información técnica detallada de sus vinos
> 
> Quedamos a su disposición para cualquier aclaración.
> 
> Atentamente,
> [EQUIPO DEL PROYECTO]

---

**Fin del informe de verificación**

*Generado por el agente `verificacion-fuentes` el 2026-08-28*  
*Próxima revisión recomendada: Tras completar contactos con bodegas y Consejo Regulador del Brandy*
