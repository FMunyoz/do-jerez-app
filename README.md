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

Este es el esqueleto inicial generado con `create-expo-app` (plantilla `blank-typescript`), sin contenido ni pantallas todavía. El siguiente paso natural es que el agente `conocimiento-do-jerez` defina la taxonomía de contenido, y que `mobile-react-native` empiece a construir la navegación y las pantallas base.
