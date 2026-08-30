# Arquitectura del Backend - DO Jerez App

## 📐 Visión general

El backend de DO Jerez es un servidor Express + TypeScript que implementa un sistema RAG (Retrieval-Augmented Generation) sobre contenido verificado de vinos de Jerez, integrado con Claude AI de Anthropic.

```
┌─────────────────┐
│  Mobile App     │
│  (React Native) │
└────────┬────────┘
         │ HTTP/JSON
         ▼
┌─────────────────────────────────────────┐
│         Express Backend                 │
│  ┌───────────────────────────────────┐  │
│  │  POST /api/chat                   │  │
│  │  1. Recibe mensaje del usuario    │  │
│  │  2. Busca contenido relevante     │  │
│  │  3. Construye contexto            │  │
│  │  4. Llama a Claude API            │  │
│  │  5. Devuelve respuesta            │  │
│  └───────────────────────────────────┘  │
│                                         │
│  ┌─────────────┐  ┌─────────────────┐  │
│  │ Content     │  │ Claude Service  │  │
│  │ Loader      │  │                 │  │
│  │ (RAG)       │  │ - System prompt │  │
│  │             │  │ - Context build │  │
│  │ - Products  │  │ - API calls     │  │
│  │ - Producers │  │                 │  │
│  │ - Glossary  │  └────────┬────────┘  │
│  └─────────────┘           │           │
└────────────────────────────┼───────────┘
                             │ HTTPS
                             ▼
                    ┌─────────────────┐
                    │  Claude API     │
                    │  (Anthropic)    │
                    └─────────────────┘
```

## 🗂️ Estructura de archivos

```
backend/
├── src/
│   ├── index.ts              # Servidor Express principal
│   ├── types.ts              # Definiciones de tipos TypeScript
│   ├── content-loader.ts     # Sistema RAG - carga y búsqueda de contenido
│   ├── claude-service.ts     # Integración con Claude API
│   └── test-chat.ts          # Script de pruebas
├── dist/                     # Código compilado (generado)
├── .env                      # Variables de entorno (NO comitear)
├── .env.example              # Plantilla de variables de entorno
├── .gitignore
├── package.json
├── tsconfig.json
├── README.md                 # Documentación de uso
└── ARCHITECTURE.md           # Este archivo
```

## 🧩 Componentes principales

### 1. Express Server (`index.ts`)

**Responsabilidades**:
- Configurar middleware (CORS, helmet, rate limiting)
- Definir endpoints de la API
- Manejar errores y validación
- Inicializar servicios al arrancar

**Endpoints**:
- `GET /health` - Health check
- `GET /api` - Información de la API
- `GET /api/content` - Estadísticas de contenido (debug)
- `POST /api/chat` - Endpoint principal del asistente

**Middleware aplicado**:
- `helmet()` - Seguridad HTTP headers
- `cors()` - Control de orígenes permitidos
- `express.json()` - Parseo de JSON
- `rateLimit()` - Límite de requests por IP

### 2. Content Loader (`content-loader.ts`)

**Responsabilidades**:
- Cargar todos los archivos JSON al iniciar
- Indexar contenido en memoria
- Buscar contenido relevante por keywords
- Scoring de relevancia

**Estructura del índice**:
```typescript
{
  products: ProductCard[],    // Fichas de productos
  producers: ProducerCard[],  // Fichas de bodegas
  glossary: GlossaryTerm[]    // Términos técnicos
}
```

**Algoritmo de búsqueda**:
1. Normalizar query (lowercase, sin acentos)
2. Extraer keywords (palabras > 2 caracteres)
3. Buscar keywords en cada tipo de contenido
4. Calcular score de relevancia por coincidencias
5. Ordenar por score y devolver top N resultados

**Scoring**:
- Coincidencia en nombre/término: +10 puntos
- Coincidencia en tipo/categoría: +8 puntos
- Coincidencia en descripción corta: +3 puntos
- Coincidencia en descripción larga: +2 puntos
- Coincidencia en maridajes/otros: +1 punto

### 3. Claude Service (`claude-service.ts`)

**Responsabilidades**:
- Gestionar conexión con Claude API
- Cargar system prompt desde markdown
- Construir contexto desde contenido recuperado
- Generar respuestas con Claude

**Flujo de generación**:
```
1. Cargar system prompt base
   ↓
2. Construir contexto desde contenido recuperado
   ↓
3. Combinar: system prompt + contexto + historial + mensaje
   ↓
4. Llamar a Claude API
   ↓
5. Extraer y devolver respuesta
```

**Formato del contexto**:
```markdown
## Productos relevantes:

### Fino (fino)
**Categoría:** sherry
**DO:** Jerez-Xérès-Sherry
**Descripción:** Vino generoso seco, pálido...
**Datos técnicos:**
- Graduación alcohólica: 15-18%
- Tipo de crianza: biological
**Maridajes:** Jamón ibérico, Gambas blancas...

## Bodegas relevantes:

### Diez Mérito
**Fundada:** 1876
**Ubicación:** jerez
**Descripción:** Bodega histórica...

## Términos técnicos relevantes:

### Solera
Fila inferior de botas...
```

### 4. Types (`types.ts`)

Definiciones de tipos TypeScript para:
- Requests y responses de la API
- Estructura de datos de productos, bodegas, glosario
- Mensajes de conversación
- Idiomas soportados

## 🔄 Flujo de una petición de chat

```
1. Cliente envía POST /api/chat
   {
     message: "¿Qué es un Fino?",
     language: "es",
     conversationHistory: []
   }
   ↓
2. Validación de request
   - message es string no vacío
   - language es uno de los 8 soportados
   ↓
3. Content Loader busca contenido relevante
   - Normaliza query: "que es un fino"
   - Keywords: ["que", "fino"] → ["fino"]
   - Busca en products, producers, glossary
   - Devuelve top 5 de cada tipo
   ↓
4. Claude Service construye contexto
   - Carga system prompt
   - Añade contenido recuperado formateado
   - Añade instrucción de idioma
   ↓
5. Claude Service llama a API
   - Model: claude-3-5-sonnet-20241022
   - Max tokens: 4096
   - Temperature: 0.7
   - System: prompt completo con contexto
   - Messages: historial + mensaje actual
   ↓
6. Procesar respuesta
   - Extraer texto de respuesta
   - Construir lista de fuentes
   ↓
7. Devolver al cliente
   {
     response: "El Fino es un vino generoso...",
     sources: ["Fichas de productos DO Jerez", ...],
     language: "es"
   }
```

## 🔐 Seguridad

### API Key de Claude

**Problema**: Si la API key está en el cliente móvil, cualquiera puede extraerla y usarla.

**Solución**: La API key vive SOLO en el backend:
- Variable de entorno `ANTHROPIC_API_KEY`
- Nunca se envía al cliente
- El cliente solo llama a nuestro endpoint `/api/chat`
- Nuestro backend hace la llamada a Claude

### Rate Limiting

Protección contra abuso:
- 100 requests por IP cada 15 minutos (configurable)
- Respuesta 429 si se excede el límite
- Headers estándar de rate limit

### CORS

Control de orígenes:
- Solo orígenes configurados en `ALLOWED_ORIGINS`
- Permite requests sin origin (apps móviles)
- Rechaza otros orígenes con error CORS

### Helmet

Headers de seguridad HTTP:
- X-Content-Type-Options: nosniff
- X-Frame-Options: DENY
- X-XSS-Protection: 1; mode=block
- Etc.

## 📊 Rendimiento

### Carga de contenido

- **Cuándo**: Al iniciar el servidor
- **Dónde**: En memoria (RAM)
- **Tamaño**: ~40 archivos JSON, <5MB total
- **Tiempo**: <1 segundo

**Ventajas**:
- Búsqueda muy rápida (sin I/O)
- Sin latencia de base de datos
- Simple para MVP

**Desventajas**:
- Requiere reinicio para actualizar contenido
- No escala a millones de documentos
- Consume RAM

### Búsqueda RAG

- **Algoritmo**: Keyword matching con scoring
- **Complejidad**: O(n) donde n = número de documentos
- **Tiempo**: <10ms para ~40 documentos
- **Escalabilidad**: Suficiente hasta ~1000 documentos

**Mejoras futuras**:
- Embeddings vectoriales (OpenAI, Cohere)
- Base de datos vectorial (Pinecone, Weaviate)
- Búsqueda semántica vs. keyword

### Llamadas a Claude

- **Latencia**: 1-3 segundos típicamente
- **Tokens**: ~500-1500 input, ~300-800 output
- **Costo**: ~$0.002-0.005 por request
- **Límites**: 50 requests/minuto (tier gratuito)

## 🧪 Testing

### Script de prueba (`test-chat.ts`)

Casos de prueba incluidos:
1. Pregunta sobre Fino en español
2. Pregunta sobre maridaje en inglés
3. Pregunta sobre jamón ibérico
4. Pregunta sobre términos técnicos (solera)
5. Pregunta sobre vermouth (caso especial sin DO)

**Ejecutar**:
```bash
npm run test
```

### Testing manual

**Con cURL**:
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"¿Qué es un Fino?","language":"es"}'
```

**Con Postman/Insomnia**:
- Importar colección (TODO: crear archivo)
- Ejecutar requests predefinidos

### Testing de integración

**Health check**:
```bash
curl http://localhost:3000/health
```

**Content stats**:
```bash
curl http://localhost:3000/api/content
```

## 🚀 Despliegue

### Variables de entorno requeridas

```env
# Obligatorias
ANTHROPIC_API_KEY=sk-ant-api03-...

# Opcionales (con defaults)
PORT=3000
NODE_ENV=production
ALLOWED_ORIGINS=https://tu-app.com
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
CLAUDE_MODEL=claude-3-5-sonnet-20241022
CLAUDE_MAX_TOKENS=4096
CLAUDE_TEMPERATURE=0.7
```

### Plataformas recomendadas

1. **Railway** - Más simple, deploy automático desde Git
2. **Render** - Free tier generoso, fácil setup
3. **Fly.io** - Buena latencia global, edge deployment
4. **DigitalOcean App Platform** - Predecible, buen precio
5. **AWS Elastic Beanstalk** - Más complejo, máxima flexibilidad

### Checklist de despliegue

- [ ] Configurar `ANTHROPIC_API_KEY` en variables de entorno
- [ ] Configurar `ALLOWED_ORIGINS` con dominio de producción
- [ ] Configurar `NODE_ENV=production`
- [ ] Verificar que `docs/data/` está incluido en el deploy
- [ ] Configurar health check en `/health`
- [ ] Configurar logs y monitoring
- [ ] Configurar alertas de errores (Sentry, etc.)
- [ ] Configurar límites de gasto en Anthropic console

## 🔮 Roadmap

### Corto plazo (MVP)
- [x] Endpoint de chat básico
- [x] Sistema RAG con keyword search
- [x] Integración con Claude
- [x] Multiidioma (8 idiomas)
- [x] Rate limiting
- [ ] Tests automatizados (Jest)
- [ ] CI/CD pipeline

### Medio plazo
- [ ] Embeddings vectoriales para búsqueda semántica
- [ ] Base de datos para persistir conversaciones
- [ ] Autenticación de usuarios (JWT)
- [ ] Endpoint para recargar contenido sin reiniciar
- [ ] Caché de respuestas frecuentes (Redis)
- [ ] Métricas y analytics (Mixpanel, Amplitude)
- [ ] Streaming de respuestas (SSE)

### Largo plazo
- [ ] Fine-tuning de modelo con datos específicos
- [ ] Soporte para imágenes (reconocimiento de etiquetas)
- [ ] Recomendaciones personalizadas
- [ ] Integración con inventarios de bodegas
- [ ] API pública para terceros
- [ ] Webhooks para notificaciones

## 📚 Referencias

- [Anthropic Claude API Docs](https://docs.anthropic.com/)
- [Express.js Best Practices](https://expressjs.com/en/advanced/best-practice-security.html)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [RAG Pattern](https://www.anthropic.com/index/contextual-retrieval)

---

**Última actualización**: 2026-08-30  
**Versión**: 1.0.0  
**Autor**: Agente backend-api
