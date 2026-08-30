# App experta en DO Jerez-Xeres-Sherry

App móvil (Android/iOS) experta en los productos de la Denominación de Origen "Jerez-Xérès-Sherry": vinos de Jerez (Fino, Manzanilla, Amontillado, Oloroso, Palo Cortado, Cream, Pedro Ximénez...), brandy de Jerez y vinagre de Jerez, además de un asistente conversacional pensado para sommeliers y chefs profesionales. Multiidioma, con imágenes. También cubre el vermouth de Jerez, aclarando siempre que no tiene DO propia aunque use vino de Jerez como base.

## Stack

- [Expo](https://expo.dev) + React Native + TypeScript (una sola base de código para Android e iOS).
- Desarrollo asistido con [OpenCode](https://opencode.ai) conectado a Claude, usando un equipo de agentes especializados — ver `README-agentes-opencode.md`.

## Primeros pasos

```bash
npm install
npm start
```

Luego elige `a` (Android), `i` (iOS) o `w` (web) según dónde quieras probar la app, o escanea el código QR con la app Expo Go en tu teléfono.

## Estructura de agentes de desarrollo

Este repositorio incluye en `.opencode/agents/` la configuración de los 12 agentes especializados definidos para este proyecto (contenido experto, verificación de fuentes, localización, desarrollo mobile, UI/UX, backend, imágenes, el motor del asistente conversacional, QA, DevOps y legal). Instrucciones completas de instalación y uso en [`README-agentes-opencode.md`](./README-agentes-opencode.md).

`AGENTS.md` contiene las reglas fijas del proyecto que cualquier agente de IA que trabaje aquí (los nuestros u otros) debe respetar.

## Estructura del proyecto

```
do-jerez-app/
├── backend/              # Backend API con Claude AI + RAG
│   ├── src/             # Código TypeScript
│   ├── README.md        # Guía completa de instalación
│   ├── ARCHITECTURE.md  # Arquitectura técnica
│   ├── MOBILE_INTEGRATION.md  # Guía de integración
│   └── DEPLOYMENT.md    # Guía de despliegue
├── src/                 # App móvil React Native
├── docs/                # Contenido verificado (JSON)
│   ├── data/           # Productos, bodegas, glosario
│   └── ia-conversacional/  # System prompt de Claude
└── .opencode/          # Configuración de agentes

```

## Backend API

El backend proporciona un **asistente conversacional experto en vinos de Jerez** con integración de Claude AI y sistema RAG.

### Quick Start

```bash
cd backend
npm install
cp .env.example .env
# Editar .env y añadir tu ANTHROPIC_API_KEY
npm run dev
```

### Características

- ✅ Endpoint de chat con Claude AI
- ✅ Sistema RAG sobre contenido verificado
- ✅ Multiidioma (8 idiomas)
- ✅ API key segura (solo en backend)
- ✅ Rate limiting y CORS
- ✅ Listo para producción

**Documentación completa**: [`backend/README.md`](./backend/README.md)

## Estado del proyecto

**Fase 0 completada (2026-08-28):** Taxonomía de contenido definida por el agente `conocimiento-do-jerez`.

**Backend completado (2026-08-30):** API con Claude AI + RAG lista para integración.

### Alcance de contenido definido

- **7 bodegas/marcas:** Dios Baco, Diez Mérito, Bodegas Tradición, Maestro Sierra, Yuste, Hidalgo, Xeranthia
- **2 Denominaciones de Origen:** Jerez-Xérès-Sherry, Manzanilla-Sanlúcar de Barrameda
- **4 categorías de producto:** Vinos de Jerez (DO), Brandy de Jerez (DO), Vinagre de Jerez (DOP), Vermouth de Jerez (sin DO)
- **8 idiomas:** ES, EN, FR, DE, PT, IT, ZH, JA

### Documentación de taxonomía

- [`docs/FASE-0-RESUMEN.md`](./docs/FASE-0-RESUMEN.md) — Resumen ejecutivo
- [`docs/taxonomia-contenido.md`](./docs/taxonomia-contenido.md) — Taxonomía completa
- [`docs/schemas/`](./docs/schemas/) — JSON Schemas de fichas de producto y bodega
- [`docs/data/producers-mapping.json`](./docs/data/producers-mapping.json) — Mapeo bodegas → productos

### Documentación del backend

- [`backend/README.md`](./backend/README.md) — Instalación y uso
- [`backend/ARCHITECTURE.md`](./backend/ARCHITECTURE.md) — Arquitectura técnica
- [`backend/MOBILE_INTEGRATION.md`](./backend/MOBILE_INTEGRATION.md) — Integración con React Native
- [`backend/API_EXAMPLES.md`](./backend/API_EXAMPLES.md) — Ejemplos de API
- [`backend/DEPLOYMENT.md`](./backend/DEPLOYMENT.md) — Despliegue a producción
- [`backend/SUMMARY.md`](./backend/SUMMARY.md) — Resumen ejecutivo

### Siguiente paso

Fase 1: Integrar el backend con la app móvil React Native (ver `backend/MOBILE_INTEGRATION.md`).
