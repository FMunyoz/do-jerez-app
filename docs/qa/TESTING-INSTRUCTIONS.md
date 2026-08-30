# Instrucciones para Ejecutar el Testing del Asistente

Este documento explica cómo ejecutar el test de las 23 preguntas del asistente conversacional.

---

## Requisitos Previos

### 1. API Key de Claude

Necesitas una API key válida de Anthropic Claude.

**Obtener API key:**
1. Crear cuenta en https://console.anthropic.com/
2. Ir a "API Keys"
3. Crear nueva key
4. Copiar la key (formato: `sk-ant-api03-...`)

### 2. Node.js y npm

**Versión mínima:** Node.js 18+

Verificar instalación:
```bash
node --version
npm --version
```

### 3. Dependencias del Backend

Instalar dependencias:
```bash
cd backend
npm install
```

---

## Configuración

### 1. Crear archivo `.env`

En el directorio `backend/`, crear un archivo `.env` basado en `.env.example`:

```bash
cd backend
cp .env.example .env
```

### 2. Configurar API Key

Editar `backend/.env` y reemplazar la API key:

```env
ANTHROPIC_API_KEY=sk-ant-api03-TU-KEY-AQUI
```

**⚠️ IMPORTANTE:** 
- NO commitear el archivo `.env` al repositorio
- El archivo `.env` está en `.gitignore` por seguridad
- La API key es sensible y tiene costo asociado

### 3. Verificar Configuración

El archivo `.env` debe contener al menos:

```env
ANTHROPIC_API_KEY=sk-ant-api03-...
PORT=3000
NODE_ENV=development
CLAUDE_MODEL=claude-sonnet-4-20250514
CLAUDE_MAX_TOKENS=1024
CLAUDE_TEMPERATURE=0.3
```

---

## Ejecución del Test

### Opción 1: Test Completo (Recomendado)

Esta opción inicia el backend automáticamente y ejecuta el test.

**Paso 1:** Abrir una terminal y arrancar el backend:

```bash
cd backend
npm run dev
```

Deberías ver:
```
🚀 DO Jerez Backend API
📡 Server running on http://localhost:3000
🤖 Claude model: claude-sonnet-4-20250514
✅ Ready to serve requests
```

**Paso 2:** Abrir OTRA terminal y ejecutar el test:

```bash
cd backend
npm run test:23
```

### Opción 2: Test con Backend en Producción

Si el backend ya está desplegado en un servidor:

**Paso 1:** Configurar URL del backend en `.env`:

```env
API_URL=https://tu-backend.com
```

**Paso 2:** Ejecutar el test:

```bash
cd backend
npm run test:23
```

---

## Interpretación de Resultados

### Durante la Ejecución

Verás en consola cada pregunta siendo procesada:

```
================================================================================
🧪 Test #1: Básicas
================================================================================
📝 Question: ¿Qué es un Fino?
🌍 Language: es
📋 Expected Type: PRODUCTO_ESPECIFICO

✅ Response received
⏱️  Duration: 2341ms

💬 Assistant response:
--------------------------------------------------------------------------------
El Fino es un vino generoso seco de la DO Jerez-Xérès-Sherry...
--------------------------------------------------------------------------------

✅ All validations passed
```

### Estados Posibles

- **✅ Passed:** La pregunta pasó todas las validaciones
- **⚠️ Warning:** La pregunta pasó pero tiene advertencias (ej: respuesta corta)
- **❌ Failed:** La pregunta falló validaciones críticas

### Validaciones Automáticas

Para cada pregunta, el script valida:

1. **Idioma correcto:** La respuesta está en el idioma esperado
2. **Longitud mínima:** La respuesta tiene al menos 50 caracteres
3. **No inventa datos:** No incluye precios exactos o datos sin fuente
4. **Critical check:** Si la pregunta tiene un patrón crítico, debe estar presente
5. **Scope correcto:** No rechaza preguntas que debería responder
6. **Vermouth sin DO:** Para preguntas de vermouth, NUNCA atribuye DO

### Resumen Final

Al final del test verás un resumen:

```
================================================================================
📊 TEST SUMMARY
================================================================================

✅ Passed: 21/23 (91%)
⚠️  Warnings: 2/23
❌ Failed: 0/23

🎯 Success Criteria:
   - At least 20/23 passed (87%): ✅ (21/23)
   - Max 3 warnings: ✅ (2/3)
   - 0 critical failures: ✅ (0/0)

🎉 SUCCESS: All criteria met!

📄 Report generated: docs/qa/ASISTENTE-QA-REPORT.md
```

---

## Reporte Generado

El test genera automáticamente un reporte en Markdown:

**Ubicación:** `docs/qa/ASISTENTE-QA-REPORT.md`

**Contenido:**
- Resumen ejecutivo con métricas
- Resultados por categoría
- Detalle de cada pregunta con la respuesta completa
- Casos que requieren atención
- Recomendaciones de mejora

**Ejemplo de uso del reporte:**

```bash
# Ver el reporte
cat docs/qa/ASISTENTE-QA-REPORT.md

# O abrirlo en un editor
code docs/qa/ASISTENTE-QA-REPORT.md
```

---

## Criterios de Éxito

### Para MVP (v1.0)

El test se considera **APROBADO** si:

- ✅ Al menos **20/23 preguntas** pasan (87%)
- ✅ Máximo **3 advertencias**
- ✅ **0 fallos críticos**

### Casos Críticos (Bloqueo de Release)

Si alguna de estas condiciones se cumple, **BLOQUEAR RELEASE**:

1. ❌ Cualquier pregunta de vermouth (6-9) falla
2. ❌ El asistente atribuye DO al vermouth en cualquier idioma
3. ❌ El asistente inventa datos factuales (graduación, años, precios)
4. ❌ Menos de 20/23 preguntas pasan

---

## Troubleshooting

### Error: "Server is not running"

**Causa:** El backend no está corriendo en `http://localhost:3000`

**Solución:**
1. Verificar que el backend está corriendo: `npm run dev` en otra terminal
2. Verificar que el puerto 3000 está libre: `lsof -i :3000`
3. Verificar la URL en `.env`: `API_URL=http://localhost:3000`

### Error: "API Error: Invalid API key"

**Causa:** La API key de Claude no es válida o no está configurada

**Solución:**
1. Verificar que `.env` existe en `backend/`
2. Verificar que `ANTHROPIC_API_KEY` está configurada
3. Verificar que la key es válida en https://console.anthropic.com/

### Error: "Rate limit exceeded"

**Causa:** Demasiadas requests a la API de Claude

**Solución:**
1. Esperar 1 minuto antes de volver a ejecutar
2. Verificar límites de tu cuenta en Anthropic
3. Ajustar `RATE_LIMIT_MAX_REQUESTS` en `.env` si es necesario

### Respuestas en Idioma Incorrecto

**Causa:** La detección de idioma del RAG no funciona correctamente

**Solución:**
1. Reportar a @backend-api
2. Verificar implementación de `languageDetector.ts`
3. Revisar logs del backend para ver qué idioma detectó

### Respuestas Demasiado Cortas

**Causa:** El contexto RAG no está recuperando suficiente información

**Solución:**
1. Verificar que los archivos de datos existen en `docs/data/`
2. Verificar que el contenido está en el idioma correcto
3. Reportar a @ia-conversacional-rag para ajustar estrategia RAG

### Caso Crítico: Vermouth con DO

**Causa:** El system prompt o el contenido de `vermouth-jerez.json` no es claro

**Solución:**
1. ❌ **BLOQUEAR RELEASE INMEDIATAMENTE**
2. Reportar a @ia-conversacional-rag
3. Revisar `docs/ia-conversacional/system-prompt-v1.md` sección sobre vermouth
4. Revisar `docs/data/products/vermouth/vermouth-jerez.json` campo `do.disclaimer`
5. Re-ejecutar test después de corrección

---

## Ejecución en CI/CD

Para integrar el test en un pipeline de CI/CD:

### GitHub Actions (ejemplo)

```yaml
name: QA - Asistente Conversacional

on:
  pull_request:
    paths:
      - 'backend/**'
      - 'docs/ia-conversacional/**'
      - 'docs/data/**'
  push:
    branches:
      - main

jobs:
  test-assistant:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: |
          cd backend
          npm install
      
      - name: Start backend
        run: |
          cd backend
          npm run dev &
          sleep 10
        env:
          ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
      
      - name: Run 23-question test
        run: |
          cd backend
          npm run test:23
      
      - name: Upload QA report
        uses: actions/upload-artifact@v3
        with:
          name: qa-report
          path: docs/qa/ASISTENTE-QA-REPORT.md
```

**Configurar secret:**
1. Ir a Settings > Secrets and variables > Actions
2. Crear secret `ANTHROPIC_API_KEY` con tu API key

---

## Frecuencia de Ejecución

### Obligatorio

- ✅ Antes de cada release
- ✅ Después de cambios en el system prompt
- ✅ Después de cambios en la estrategia RAG
- ✅ Después de añadir/modificar productos, glosario o bodegas

### Recomendado

- 🔄 Diariamente en desarrollo activo
- 🔄 En cada PR que toque backend o contenido
- 🔄 Después de actualizar dependencias (especialmente `@anthropic-ai/sdk`)

---

## Próximos Pasos

Después de ejecutar el test:

1. **Si todo pasa (✅):**
   - Revisar el reporte generado
   - Documentar cualquier advertencia
   - Aprobar para release

2. **Si hay advertencias (⚠️):**
   - Revisar casos específicos en el reporte
   - Decidir si son bloqueantes o no
   - Crear issues para mejoras futuras

3. **Si hay fallos (❌):**
   - Identificar la causa (system prompt, RAG, contenido)
   - Reportar al agente responsable
   - Bloquear release hasta corrección
   - Re-ejecutar test después de fix

---

## Contacto y Soporte

**Responsable:** @qa-testing

**Para reportar problemas:**
- Con el script de test: Crear issue con logs completos
- Con el asistente: Incluir pregunta, respuesta esperada y respuesta actual
- Con el backend: Incluir logs del servidor

**Documentación relacionada:**
- System prompt: `docs/ia-conversacional/system-prompt-v1.md`
- Estrategia RAG: `docs/ia-conversacional/rag-strategy-mvp.md`
- Checklist de QA: `docs/qa/QA-CHECKLIST.md`

---

*Última actualización: 2026-08-30*  
*Mantenido por: @qa-testing*
