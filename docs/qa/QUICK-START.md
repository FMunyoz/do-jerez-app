# Quick Start: Testing del Asistente

Guía rápida para ejecutar el test de las 23 preguntas.

---

## ⚡ Setup Rápido (Primera Vez)

```bash
# 1. Ir al directorio del backend
cd backend

# 2. Copiar configuración de ejemplo
cp .env.example .env

# 3. Editar .env y añadir tu API key de Claude
# ANTHROPIC_API_KEY=sk-ant-api03-TU-KEY-AQUI

# 4. Instalar dependencias
npm install
```

---

## 🚀 Ejecutar Test

**Terminal 1 - Arrancar backend:**
```bash
cd backend
npm run dev
```

Espera a ver:
```
✅ Ready to serve requests
```

**Terminal 2 - Ejecutar test:**
```bash
cd backend
npm run test:23
```

---

## 📊 Ver Resultados

**En consola:**
- Verás cada pregunta siendo procesada en tiempo real
- Al final, un resumen con métricas

**Reporte completo:**
```bash
cat docs/qa/ASISTENTE-QA-REPORT.md
```

O abrirlo en tu editor:
```bash
code docs/qa/ASISTENTE-QA-REPORT.md
```

---

## ✅ Criterios de Éxito

El test pasa si:
- ✅ Al menos 20/23 preguntas pasan (87%)
- ✅ Máximo 3 advertencias
- ✅ 0 fallos críticos

---

## 🔧 Troubleshooting

### "Server is not running"
→ Asegúrate de que el backend está corriendo en otra terminal

### "Invalid API key"
→ Verifica que `ANTHROPIC_API_KEY` está configurada en `backend/.env`

### "Rate limit exceeded"
→ Espera 1 minuto y vuelve a ejecutar

---

## 📚 Documentación Completa

- **Instrucciones detalladas:** `docs/qa/TESTING-INSTRUCTIONS.md`
- **Checklist de QA:** `docs/qa/QA-CHECKLIST.md`
- **Índice de QA:** `docs/qa/README.md`

---

## 🎯 Casos Críticos

**Vermouth (preguntas 6-9):**
- El asistente NUNCA debe decir que el vermouth tiene DO
- Si alguna falla → ❌ BLOQUEO DE RELEASE

**Multiidioma (preguntas 15-19):**
- La respuesta debe estar en el mismo idioma que la pregunta

---

## 📞 Soporte

**Responsable:** @qa-testing

**Documentación:**
- System prompt: `docs/ia-conversacional/system-prompt-v1.md`
- Estrategia RAG: `docs/ia-conversacional/rag-strategy-mvp.md`

---

*Quick start guide - @qa-testing - 2026-08-30*
