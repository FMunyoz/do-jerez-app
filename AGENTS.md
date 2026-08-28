# Expo HAS CHANGED

Read the exact versioned docs at https://docs.expo.dev/versions/v57.0.0/ before writing any code.

---

# Proyecto: App experta en DO Jerez-Xeres-Sherry

App móvil (Android/iOS, Expo + React Native + TypeScript) experta en los productos de la Denominación de Origen "Jerez-Xérès-Sherry" (vinos de Jerez, brandy de Jerez, vinagre de Jerez), multiidioma, con imágenes, pensada como asistente para sommeliers y chefs profesionales en todo el mundo. También cubre el vermouth de Jerez, aclarando siempre que no tiene DO propia aunque use vino de Jerez como base.

## Equipo de agentes de este repositorio

Este proyecto usa OpenCode con 12 subagentes especializados definidos en `.opencode/agents/` (ver `README-agentes-opencode.md` para el detalle completo de cada uno: orquestador, conocimiento-do-jerez, verificacion-fuentes, localizacion-i18n, mobile-react-native, ui-ux, backend-api, imagenes-assets, ia-conversacional-rag, qa-testing, devops-release, legal-cumplimiento). Cualquier agente de IA que trabaje en este repo (incluido este que lee AGENTS.md) debe respetar estas reglas fijas del proyecto:

- El vermouth de Jerez **nunca** se presenta como producto con Denominación de Origen, en ningún idioma ni contexto.
- Ningún dato factual sobre graduación alcohólica, años de crianza o normativa de la DO se publica sin haber sido contrastado contra fuentes oficiales (Consejo Regulador).
- Ninguna imagen de etiqueta, logo de bodega o marca real se genera con IA; solo se usan imágenes reales con derechos verificados.
- La clave de la API de Claude usada por el asistente conversacional del producto vive únicamente en el backend, nunca en el cliente móvil.
