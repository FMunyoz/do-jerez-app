# Estado del Glosario Técnico - DO Jerez

**Fecha de última actualización:** 30 de agosto de 2026  
**Responsable:** @conocimiento-do-jerez + @qa-testing  
**Estado:** ⚠️ **FASE 1 COMPLETADA - 4 CATEGORÍAS PENDIENTES**

---

## 📊 Resumen Ejecutivo

| Métrica | Valor | Estado |
|---------|-------|--------|
| **Términos implementados** | 24 | ✅ |
| **Idiomas por término** | 8 (100%) | ✅ |
| **Categorías implementadas** | 5/9 (55.6%) | ⚠️ |
| **Categorías pendientes** | 4/9 (44.4%) | ⚠️ |
| **Calidad de traducciones** | Verificada | ✅ |

---

## ✅ Fase 1: COMPLETADA (5 categorías, 24 términos)

### Categorías Implementadas

1. **crianza** (7 términos) ✅
   - solera, criaderas, velo-de-flor, crianza-biologica, crianza-oxidativa, saca, rocio

2. **elaboracion** (5 términos) ✅
   - encabezado, mosto, clarificacion, sobretablas, fortificacion

3. **uvas** (3 términos) ✅
   - palomino, pedro-ximenez, moscatel

4. **herramientas** (4 términos) ✅
   - venencia, bota, catavino, jarra

5. **geografia** (5 términos) ✅
   - marco-de-jerez, albariza, levante, poniente, asoleo

**Total Fase 1:** 24 términos × 8 idiomas = **192 definiciones completas**

---

## ⚠️ Fase 2: PENDIENTE (4 categorías)

### Categorías Pendientes de Implementar

Las siguientes categorías están **definidas en el schema** (`docs/schemas/glossary.schema.json`) pero **NO tienen términos implementados**:

1. ❌ **procesos** - Procesos específicos de elaboración
   - Ejemplos sugeridos: fermentación, clarificación, trasiego, etc.

2. ❌ **clasificacion** - Clasificación de vinos (tipos, estilos)
   - Ejemplos sugeridos: vino generoso, vino dulce natural, VORS, VOS, etc.

3. ❌ **clima** - Términos climáticos específicos del Marco de Jerez
   - Ejemplos sugeridos: levante (ya en geografía), poniente (ya en geografía), humedad relativa, etc.

4. ❌ **suelos** - Tipos de suelos (además de albariza)
   - Ejemplos sugeridos: barro, arena, albariza (ya en geografía), etc.

**Nota:** Algunas de estas categorías pueden tener solapamiento con las ya implementadas (ej: "levante" y "poniente" están en geografía, pero podrían estar también en clima).

---

## 🔍 Verificación de Calidad

### ✅ Verificación Completada (30/08/2026)

**Responsable:** @qa-testing  
**Reporte completo:** `docs/REPORTE-VERIFICACION-GLOSARIO.md`

**Resultados:**
- ✅ 24/24 términos tienen 8 idiomas completos (es, en, fr, de, pt, it, zh, ja)
- ✅ 5/5 archivos JSON válidos (sin errores de sintaxis)
- ✅ Todos los archivos validados contra el schema
- ✅ Campos obligatorios presentes en todos los términos (`term`, `definition`)
- ✅ 1 error de encoding corregido (`uvas.json` - comillas chinas → ASCII)

**Advertencias (no bloqueantes):**
- ⚠️ 48 advertencias sobre "definiciones cortas" en zh/ja (falsos positivos del contador de palabras)
- ⚠️ Varios términos tienen datos marcados con `[VERIFICAR]` que requieren confirmación con el Consejo Regulador

---

## 📋 Decisión de Alcance Requerida

**Pregunta para Federico:**

¿Cuál es el alcance final del glosario?

**Opción A: Alcance Mínimo (actual)**
- Mantener solo las 5 categorías implementadas (24 términos)
- Marcar las 4 categorías pendientes como "fuera de alcance"
- Actualizar el schema para eliminar las categorías no implementadas

**Opción B: Alcance Completo**
- Implementar las 4 categorías pendientes
- Definir cuántos términos por categoría
- Delegar a @conocimiento-do-jerez + @localizacion-i18n
- Estimar: ~15-20 términos adicionales × 8 idiomas = ~120-160 definiciones

**Opción C: Alcance Incremental**
- Mantener el alcance actual como "Fase 1"
- Planificar "Fase 2" para más adelante (antes del release)
- Mantener el schema con las 9 categorías para futuro

---

## 🚀 Próximos Pasos (según decisión de alcance)

### Si Opción A (Alcance Mínimo):
1. Actualizar `glossary.schema.json` para eliminar categorías no implementadas
2. Marcar el glosario como "COMPLETADO" en la documentación
3. Proceder con la integración en la app y el asistente IA

### Si Opción B (Alcance Completo):
1. @conocimiento-do-jerez: Definir términos para las 4 categorías pendientes
2. @localizacion-i18n: Traducir nuevos términos a 8 idiomas
3. @verificacion-fuentes: Verificar datos factuales
4. @qa-testing: Verificar completitud de traducciones
5. Marcar como "COMPLETADO" cuando las 9 categorías estén implementadas

### Si Opción C (Alcance Incremental):
1. Marcar Fase 1 como "COMPLETADA" (24 términos, 5 categorías)
2. Documentar Fase 2 como "PLANIFICADA" (4 categorías pendientes)
3. Proceder con la integración usando el contenido actual
4. Planificar Fase 2 antes del release público

---

## 📄 Archivos Relacionados

- **Schema:** `docs/schemas/glossary.schema.json`
- **Datos:** `docs/data/glossary/*.json` (5 archivos)
- **Verificación:** `docs/verificacion-glosario-crianza.md` (solo crianza)
- **Reporte QA:** `docs/REPORTE-VERIFICACION-GLOSARIO.md` (completo)
- **Este documento:** `docs/GLOSARIO-ESTADO.md`

---

## ✅ Confirmaciones

- [x] Los 24 términos tienen 8 idiomas completos (verificado por @qa-testing)
- [x] Todos los archivos JSON son válidos (verificado por @qa-testing)
- [x] El alcance actual (5 categorías) NO es el alcance final definido en el schema (9 categorías)
- [ ] **PENDIENTE:** Decisión de Federico sobre el alcance final

---

**Última actualización:** 30 de agosto de 2026  
**Próxima revisión:** Después de la decisión de alcance
