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

## Estado del proyecto

**Fase 0 completada (2026-08-28):** Taxonomía de contenido definida por el agente `conocimiento-do-jerez`.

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

### Siguiente paso

Fase 1: El agente `verificacion-fuentes` debe contrastar los datos marcados como `[VERIFICAR]` contra fuentes oficiales (Consejo Regulador, webs de bodegas).
