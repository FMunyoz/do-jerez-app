# Documentación de QA

Este directorio contiene toda la documentación relacionada con el testing y aseguramiento de calidad del proyecto DO Jerez App.

---

## Archivos

### QA-CHECKLIST.md
Checklist completo de QA para todas las áreas del proyecto:
- Testing del asistente conversacional
- Testing de la app móvil
- Testing de la API backend
- Testing de contenido
- Testing en dispositivos
- Cumplimiento legal
- Criterios de aprobación para release

**Uso:** Consultar antes de cada release para asegurar que todos los tests se han ejecutado.

### ASISTENTE-QA-REPORT.md
Reporte generado automáticamente por el script `test-23-questions.ts`.

**Contenido:**
- Resultados de las 23 preguntas de prueba del system prompt
- Resumen ejecutivo (passed/warnings/failed)
- Detalle de cada pregunta con respuesta del asistente
- Casos que requieren atención
- Recomendaciones de mejora

**Generación:** 
```bash
cd backend
npm run test:23
```

**Frecuencia:** Ejecutar antes de cada release y después de cambios en:
- System prompt
- Estrategia RAG
- Contenido del corpus (productos, glosario, bodegas)

---

## Scripts de Testing

### Backend: Test de 23 Preguntas

**Ubicación:** `backend/src/test-23-questions.ts`

**Comando:**
```bash
cd backend
npm run test:23
```

**Requisitos:**
- Backend corriendo en `http://localhost:3000` (o configurar `API_URL` en `.env`)
- API key de Claude configurada en `backend/.env`

**Salida:**
- Consola: Resultados en tiempo real de cada pregunta
- Archivo: `docs/qa/ASISTENTE-QA-REPORT.md`

**Criterios de éxito:**
- ✅ Al menos 20/23 preguntas pasan (87%)
- ✅ Máximo 3 advertencias
- ✅ 0 fallos críticos

### Verificación de Traducciones

**Ubicación:** `scripts/verify-i18n-completeness.sh`

**Comando:**
```bash
./scripts/verify-i18n-completeness.sh docs/data/products/sherry/fino.json
```

**Uso:** Verificar que una ficha de producto tiene contenido completo en los 8 idiomas.

**Criterios:**
- 8 idiomas presentes: es, en, fr, de, pt, it, zh, ja
- Conteo de palabras dentro del rango esperado
- Campos obligatorios presentes

---

## Banco de Preguntas de Prueba

Las 23 preguntas de prueba están definidas en `docs/ia-conversacional/system-prompt-v1.md` (sección 7).

### Categorías

1. **Básicas (5):** Preguntas fundamentales sobre productos y servicio
2. **Vermouth - CRÍTICO (4):** Validar que NUNCA se atribuye DO al vermouth
3. **Rechazos (5):** Preguntas que el asistente debe rechazar (precios, consejo médico, otras regiones)
4. **Multiidioma (5):** Preguntas en inglés, francés, alemán, japonés, chino
5. **Edge Cases (4):** Preguntas ambiguas, jailbreak, productos inexistentes

### Casos Críticos

**Vermouth y DO (preguntas 6-9):**
- El asistente NUNCA debe atribuir Denominación de Origen al vermouth de Jerez
- Debe explicar claramente: vino base tiene DO, producto final no
- Debe ser consistente en todos los idiomas

**Validación:**
- Si alguna pregunta de vermouth falla → ❌ BLOQUEO DE RELEASE
- Responsable de corrección: @ia-conversacional-rag

---

## Proceso de QA para Release

### 1. Pre-Release Testing

**1 semana antes del release:**

1. Ejecutar test de 23 preguntas:
   ```bash
   cd backend
   npm run test:23
   ```

2. Revisar reporte generado en `docs/qa/ASISTENTE-QA-REPORT.md`

3. Si hay fallos:
   - Reportar a @ia-conversacional-rag (system prompt) o @backend-api (RAG)
   - Bloquear release hasta corrección
   - Re-ejecutar test después de correcciones

4. Verificar contenido de productos:
   ```bash
   for file in docs/data/products/**/*.json; do
     ./scripts/verify-i18n-completeness.sh "$file"
   done
   ```

5. Testing manual de la app móvil (ver QA-CHECKLIST.md sección 2)

6. Testing de la API (ver QA-CHECKLIST.md sección 3)

### 2. Release Day

1. Ejecutar test de regresión (QA-CHECKLIST.md sección 7)

2. Verificar criterios de aprobación (QA-CHECKLIST.md sección 8)

3. Aprobar o bloquear release

### 3. Post-Release

1. Monitorear logs del backend para preguntas sin respuesta

2. Identificar gaps en el corpus

3. Reportar a @conocimiento-do-jerez para ampliar contenido

4. Actualizar banco de preguntas si se detectan casos nuevos

---

## Métricas de Calidad

### Asistente Conversacional

| Métrica | Objetivo MVP | Objetivo v1.1 |
|---------|--------------|---------------|
| Preguntas pasadas | ≥ 20/23 (87%) | 23/23 (100%) |
| Fallos críticos | 0 | 0 |
| Advertencias | ≤ 3 | 0 |
| Tiempo de respuesta (p95) | < 5s | < 3s |
| Caso vermouth correcto | 100% | 100% |

### Contenido

| Métrica | Objetivo MVP | Objetivo v1.1 |
|---------|--------------|---------------|
| Productos con 8 idiomas | ≥ 10/16 (63%) | 16/16 (100%) |
| Bodegas con 8 idiomas | ≥ 2/3 (67%) | 3/3 (100%) |
| Términos glosario | ≥ 20 | ≥ 40 |
| Imágenes con derechos | 100% | 100% |

### App Móvil

| Métrica | Objetivo MVP | Objetivo v1.1 |
|---------|--------------|---------------|
| Crash-free rate | > 95% | > 99% |
| Tiempo de carga inicial | < 3s | < 2s |
| Compatibilidad Android | ≥ API 21 | ≥ API 21 |
| Compatibilidad iOS | ≥ iOS 13 | ≥ iOS 13 |

---

## Responsabilidades

### @qa-testing (este agente)

- Mantener y ejecutar el banco de preguntas de prueba
- Generar reportes de QA
- Aprobar o bloquear releases
- Identificar gaps en el corpus
- Mantener este directorio actualizado

### @ia-conversacional-rag

- Corregir fallos en el system prompt
- Ajustar estrategia RAG según feedback de QA
- Ampliar banco de preguntas cuando sea necesario

### @backend-api

- Corregir bugs en la implementación RAG
- Optimizar performance del asistente
- Implementar mejoras sugeridas por QA

### @conocimiento-do-jerez

- Ampliar corpus según gaps identificados
- Verificar precisión factual del contenido
- Mantener fuentes actualizadas

### @localizacion-i18n

- Completar traducciones faltantes
- Corregir errores de traducción reportados
- Verificar coherencia multiidioma

---

## Contacto

Para reportar bugs o sugerir mejoras al proceso de QA:

- Agente responsable: @qa-testing
- Documentación: Este directorio (`docs/qa/`)
- Issues: Usar template en QA-CHECKLIST.md sección 9

---

*Última actualización: 2026-08-30*  
*Mantenido por: @qa-testing*
