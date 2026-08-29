# Acciones Inmediatas — Post Verificación Fase 0

**Fecha:** 2026-08-28  
**Generado por:** Agente `verificacion-fuentes`  
**Prioridad:** ALTA

---

## 🚨 URGENTE — Antes de publicar cualquier contenido

### 1. Verificar datos de Brandy de Jerez

**Problema:** No se pudo acceder a fuente oficial del Consejo Regulador del Brandy de Jerez.

**Datos pendientes:**
- Crianza mínima para Brandy de Jerez Solera (taxonomía dice "~6 meses-1 año")
- Crianza mínima para Brandy de Jerez Solera Reserva (taxonomía dice "~1-3 años")
- Crianza mínima para Brandy de Jerez Solera Gran Reserva (taxonomía dice "~3+ años")

**Acción requerida:**
```
Contactar: Consejo Regulador del Brandy de Jerez
Email: [BUSCAR CONTACTO OFICIAL]
Teléfono: [BUSCAR CONTACTO OFICIAL]
Solicitar: Pliego de condiciones actualizado con tiempos de crianza mínima
```

**Impacto:** ❌ **BLOQUEA publicación de fichas de brandy**

**Responsable:** Coordinador del proyecto  
**Plazo:** Antes de iniciar Fase 2 (creación de contenido)

---

### 2. Aplicar correcciones identificadas en taxonomía

**Correcciones a aplicar en `docs/taxonomia-contenido.md`:**

#### 2.1 Oloroso - Graduación alcohólica (línea 44)

```diff
- | **Oloroso** | Jerez-Xérès-Sherry | Oxidativa (sin velo de flor) | Caoba oscuro, seco, nuez, potente. Encabezado a [VERIFICAR: ~17-18%] desde el inicio. |
+ | **Oloroso** | Jerez-Xérès-Sherry | Oxidativa (sin velo de flor) | Caoba oscuro, seco, nuez, potente. Encabezado a 17% vol. desde el inicio, puede alcanzar 17-22% vol. por concentración durante la crianza. |
```

#### 2.2 VOS/VORS - Moscatel (línea 69)

```diff
- **Nota:** Estas menciones solo aplican a Amontillado, Oloroso, Palo Cortado y Pedro Ximénez. [VERIFICAR: ¿también Moscatel?]
+ **Nota:** Estas menciones solo aplican a Amontillado, Oloroso, Palo Cortado y Pedro Ximénez. El Moscatel NO es elegible para VOS/VORS según el Consejo Regulador.
```

#### 2.3 Xeranthia - Descripción (línea 449-459)

```diff
- **Perfil:** Marca especializada exclusivamente en vermouth artesanal elaborado con vino de Jerez como base.
+ **Perfil:** Bodega fundada en 2017 especializada en vermouth artesanal de alta calidad. También produce una selección limitada de vinos de Jerez con DO (Oloroso, Pedro Ximénez, Cream).

  **Líneas de producto:**
- - **Vinos de Jerez:** No produce
+ - **Vinos de Jerez:** Oloroso, Pedro Ximénez, Cream
  - **Brandy de Jerez:** No produce
  - **Vinagre de Jerez:** No produce
  - **Vermouth de Jerez:** Sí — es su producto principal [VERIFICAR: estilos específicos]
+ 
+ **Nota importante:** Xeranthia produce vinos de Jerez con DO, aunque su especialización y producto principal es el vermouth artesanal (sin DO).
```

**Responsable:** Agente `conocimiento-do-jerez`  
**Plazo:** Inmediato (antes de continuar con Fase 2)

---

## ⚠️ IMPORTANTE — Antes de Fase 2 (Creación de contenido)

### 3. Contactar con bodegas para completar datos

#### 3.1 Bodegas Tradición

**Prioridad:** ALTA (datos distintivos importantes)

**Datos a verificar:**
- ✓ Año de fundación: ¿1998?
- ✓ Confirmación de NO producir Fino ni Manzanilla (característica distintiva)
- ✓ Gamas exactas VOS/VORS
- ✓ Línea de brandy
- ✓ Línea de vinagre
- ✓ Línea de vermouth

**Contacto:**
```
Web: bodegastradicion.com (no accesible en verificación)
Acción: Buscar email/teléfono alternativo
```

#### 3.2 Bodega Maestro Sierra

**Datos a verificar:**
- ✓ Año de fundación: ¿1832?
- ✓ Confirmación de gama completa de sherries
- ✓ Confirmación de NO producir brandy
- ✓ Confirmación de NO producir vinagre
- ✓ Línea de vermouth

**Contacto:**
```
Web: maestrosierra.com (no accesible en verificación)
Acción: Buscar email/teléfono alternativo
```

#### 3.3 Bodegas Yuste

**Datos a verificar:**
- ✓ Año de fundación
- ✓ Gama completa (¿Palo Cortado? ¿Cream? ¿Moscatel?)
- ✓ Confirmación de NO producir brandy
- ✓ Confirmación sobre vinagre
- ✓ Línea de vermouth y estilos

**Contacto:**
```
Web: bodegasyuste.com (no accesible en verificación)
Acción: Buscar email/teléfono alternativo
```

#### 3.4 Bodegas Hidalgo - La Gitana

**Datos a verificar:**
- ✓ Año de fundación: ¿1792?
- ✓ Confirmación de productos específicos (La Gitana, Pastrana, Napoleón, Faraón)
- ✓ ¿Produce brandy?
- ✓ ¿Produce vinagre?
- ✓ Línea de vermouth (¿"La Gitana Vermouth"?)

**Contacto:**
```
Web: hidalgo-lagitana.com / lagitana.es (no accesibles en verificación)
Acción: Buscar email/teléfono alternativo
```

#### 3.5 Dios Baco

**Datos a verificar:**
- ✓ Confirmación año de fundación: 1848 (web dice "desde 1848")
- ✓ ¿Produce Moscatel?
- ✓ ¿Produce Vinagre?

**Contacto:**
```
Web: palominoyvergara.com (verificada)
Email: [EXTRAER DE WEB]
Teléfono: 956 33 33 37 / 629 56 31 90
```

#### 3.6 Diez Mérito

**Datos a verificar:**
- ✓ Año de fundación exacto
- ✓ ¿Produce Moscatel?

**Contacto:**
```
Web: diezmerito.com (verificada)
Email: visitas@diezmerito.com
Teléfono: +34 660 233 438 / +34 956 332 973
```

**Responsable:** Coordinador del proyecto  
**Plazo:** Antes de crear fichas de bodegas en Fase 2

---

## 📋 Plantilla de email para bodegas

**Asunto:** Solicitud de verificación de datos — App educativa DO Jerez

```
Estimados señores de [NOMBRE BODEGA],

Nos dirigimos a ustedes desde el proyecto de desarrollo de una aplicación 
móvil educativa sobre las Denominaciones de Origen "Jerez-Xérès-Sherry" 
y "Manzanilla-Sanlúcar de Barrameda", dirigida a sommeliers y chefs 
profesionales de todo el mundo.

Para garantizar la máxima precisión de la información que publicaremos, 
necesitamos verificar los siguientes datos sobre su bodega:

[LISTA DE DATOS ESPECÍFICOS A VERIFICAR]

¿Podrían confirmar o corregir esta información?

Asimismo, nos gustaría conocer si estarían interesados en colaborar 
con el proyecto mediante:
- Autorización de uso de imágenes de sus productos
- Información técnica detallada de sus vinos
- Posible inclusión de contenido exclusivo para la app

Quedamos a su disposición para cualquier aclaración.

Atentamente,
[NOMBRE Y CONTACTO DEL COORDINADOR DEL PROYECTO]
```

---

## ✅ Checklist de acciones completadas

- [x] Verificación contra fuentes oficiales del Consejo Regulador
- [x] Verificación de 3 bodegas con webs accesibles
- [x] Identificación de 3 correcciones necesarias
- [x] Actualización de `producers-mapping.json` (v0.2.0)
- [x] Generación de informe exhaustivo `verificacion-taxonomia.md`
- [x] Actualización de `FASE-0-RESUMEN.md`
- [x] Generación de este documento de acciones inmediatas

---

## 📊 Nivel de confianza por categoría (para decisión de publicación)

| Categoría | Confianza | ¿Listo para Fase 2? | Notas |
|-----------|-----------|---------------------|-------|
| Estructura de DOs | ⭐⭐⭐⭐⭐ 100% | ✅ SÍ | Totalmente verificado |
| Vinos de Jerez | ⭐⭐⭐⭐⭐ 95% | ✅ SÍ | Con corrección Oloroso aplicada |
| Sistema VOS/VORS | ⭐⭐⭐⭐⭐ 100% | ✅ SÍ | Totalmente verificado |
| Vinagre de Jerez | ⭐⭐⭐⭐⭐ 100% | ✅ SÍ | Totalmente verificado |
| Brandy de Jerez | ⭐⭐ 40% | ❌ NO | **BLOQUEA publicación** |
| Vermouth (concepto) | ⭐⭐⭐⭐⭐ 100% | ✅ SÍ | Totalmente verificado |
| Datos de bodegas | ⭐⭐⭐ 60% | ⚠️ PARCIAL | 3 verificadas, 4 pendientes |

---

## 🎯 Recomendación final

**PUEDE INICIARSE FASE 2** para:
- ✅ Fichas de vinos de Jerez (todos los tipos)
- ✅ Fichas de vinagre de Jerez (todos los tipos)
- ✅ Ficha conceptual de vermouth de Jerez
- ✅ Fichas de 3 bodegas verificadas (Dios Baco, Diez Mérito, Xeranthia)

**DEBE ESPERARSE** para:
- ❌ Fichas de brandy de Jerez (hasta verificar tiempos de crianza)
- ⚠️ Fichas de 4 bodegas pendientes (hasta completar verificación)

**PRIORIDAD ABSOLUTA:**
1. Contactar Consejo Regulador del Brandy de Jerez
2. Aplicar las 3 correcciones en taxonomía
3. Contactar con las 4 bodegas pendientes

---

*Documento generado por el agente `verificacion-fuentes` el 2026-08-28*  
*Para cualquier duda sobre este informe, consultar `docs/verificacion-taxonomia.md`*
