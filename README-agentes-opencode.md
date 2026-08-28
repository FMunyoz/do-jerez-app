# Agentes de OpenCode — App experta DO Jerez-Xeres-Sherry

Esta carpeta contiene la configuración de los 12 agentes definidos en el documento de arquitectura del proyecto, listos para usarse con OpenCode conectado a Claude.

## Cómo instalarlos

1. Copia la carpeta `.opencode/` completa a la raíz del repositorio del proyecto (junto al futuro `package.json` de la app Expo). Debe quedar así:

   ```
   tu-repo/
   ├── .opencode/
   │   └── agents/
   │       ├── orquestador.md
   │       ├── conocimiento-do-jerez.md
   │       ├── verificacion-fuentes.md
   │       ├── localizacion-i18n.md
   │       ├── mobile-react-native.md
   │       ├── ui-ux.md
   │       ├── backend-api.md
   │       ├── imagenes-assets.md
   │       ├── ia-conversacional-rag.md
   │       ├── qa-testing.md
   │       ├── devops-release.md
   │       └── legal-cumplimiento.md
   ├── opencode.json
   └── ... (resto del proyecto)
   ```

2. Copia también `opencode.json` a la raíz del repositorio. Si ya tienes un `opencode.json`, fusiona el contenido en lugar de sobrescribirlo.

3. Asegúrate de tener configurado el proveedor Anthropic en OpenCode (`opencode auth login` o la variable de entorno de tu clave de API), y de haber conectado el repositorio.

## Verifica los IDs de modelo antes de la primera ejecución

Los archivos usan `anthropic/claude-opus-4-5`, `anthropic/claude-sonnet-4-5` y `anthropic/claude-haiku-4-5` como modelos por defecto (los agentes de contenido experto y el diseño del asistente conversacional usan Opus; el resto usa Sonnet; las tareas ligeras usan Haiku). Los nombres de modelo de Anthropic cambian con el tiempo — antes de usar esta configuración por primera vez, ejecuta `/models` dentro de OpenCode o revisa https://models.dev para confirmar cuáles son los IDs vigentes en el momento en que implementes esto, y ajusta los archivos si hace falta.

## Cómo se usa en el día a día

- Hablas con el agente **`orquestador`** (es el agente por defecto del proyecto, configurado en `opencode.json`). Él decide a qué subagente delegar cada tarea usando la herramienta `task`.
- También puedes invocar un subagente directamente escribiendo `@nombre-del-agente tu instrucción` (por ejemplo, `@conocimiento-do-jerez redacta la ficha del Amontillado`).
- El orquestador tiene permiso amplio para editar archivos y ejecutar comandos comunes de git sin preguntar; para el resto de comandos de shell, y en la mayoría de los subagentes, OpenCode pedirá confirmación antes de ejecutar (`permission.bash: ask`). Puedes ajustar esto por agente si confías más en el flujo automatizado.

## Qué falta configurar (específico de tu entorno, no incluido aquí)

- La clave de la API de Anthropic/Claude para OpenCode (autenticación del propio OpenCode, distinta de la clave que usará el backend de la app para el asistente en producción).
- Los detalles del backend real (framework, base de datos) — los agentes están escritos para ser agnósticos a esa elección; cuando la definan, actualiza `backend-api.md` con las convenciones concretas del proyecto.
- Los idiomas de lanzamiento definitivos y el alcance de bodegas/marcas a cubrir (pendiente de confirmar con Federico según el documento de arquitectura).

## Relación con el documento de arquitectura

Estos archivos implementan literalmente los 12 agentes descritos en la Capa 1 del documento `Arquitectura de agentes — App experta en DO Jerez-Xeres-Sherry` guardado en el proyecto. El agente `ia-conversacional-rag` es quien construye el agente-producto descrito en la Capa 2 de ese documento (el asistente que verá el usuario final) — no confundir ambos: este subagente vive en OpenCode, el asistente que construye vive dentro de la app.
