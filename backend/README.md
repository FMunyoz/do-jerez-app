# DO Jerez Backend API

Backend API para la app DO Jerez con integración de Claude AI y recuperación de contenido (RAG).

## 🎯 Características

- **Endpoint de chat** con integración de Claude AI (Anthropic)
- **Sistema RAG** (Retrieval-Augmented Generation) sobre contenido verificado
- **Multiidioma**: Soporte para 8 idiomas (es, en, fr, de, pt, it, zh, ja)
- **Seguridad**: API key de Claude protegida en el backend, nunca expuesta al cliente
- **Rate limiting**: Protección contra abuso
- **CORS configurado**: Listo para integración con app móvil
- **TypeScript**: Código type-safe y mantenible

## 📋 Requisitos previos

- **Node.js** 18+ (recomendado: 20+)
- **npm** o **yarn**
- **Cuenta de Anthropic** con acceso a Claude API
- **API Key de Claude** (ver instrucciones abajo)

## 🔑 Obtener API Key de Claude

1. Ve a [console.anthropic.com](https://console.anthropic.com/)
2. Crea una cuenta o inicia sesión
3. Ve a **API Keys** en el menú
4. Haz clic en **Create Key**
5. Copia la clave (empieza con `sk-ant-api03-...`)
6. **Importante**: Guarda la clave de forma segura, solo se muestra una vez

### Precios de Claude API (referencia)

- **Claude 3.5 Sonnet**: ~$3 por millón de tokens de entrada, ~$15 por millón de tokens de salida
- Para desarrollo: El crédito inicial suele ser suficiente para pruebas
- Para producción: Configura límites de gasto en la consola de Anthropic

## 🚀 Instalación

### 1. Instalar dependencias

```bash
cd backend
npm install
```

### 2. Configurar variables de entorno

Copia el archivo de ejemplo:

```bash
cp .env.example .env
```

Edita `.env` y añade tu API key de Claude:

```env
# Anthropic Claude API Configuration
ANTHROPIC_API_KEY=sk-ant-api03-TU-CLAVE-AQUI

# Server Configuration
PORT=3000
NODE_ENV=development

# CORS Configuration (comma-separated origins)
ALLOWED_ORIGINS=http://localhost:8081,exp://192.168.1.100:8081

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Claude Configuration
CLAUDE_MODEL=claude-3-5-sonnet-20241022
CLAUDE_MAX_TOKENS=4096
CLAUDE_TEMPERATURE=0.7
```

**⚠️ IMPORTANTE**: 
- Nunca comitees el archivo `.env` al repositorio
- El archivo `.env` está en `.gitignore` por seguridad
- Cada desarrollador debe tener su propia API key

### 3. Verificar estructura de datos

El backend carga contenido desde `../docs/data/`. Asegúrate de que existe:

```
docs/
└── data/
    ├── products/
    │   ├── sherry/
    │   ├── vinegar/
    │   └── vermouth/
    ├── producers/
    └── glossary/
```

## 🏃 Ejecutar el servidor

### Modo desarrollo (con hot reload)

```bash
npm run dev
```

El servidor se iniciará en `http://localhost:3000`

### Modo producción

```bash
# Compilar TypeScript
npm run build

# Ejecutar
npm start
```

## 🧪 Probar el endpoint

### Opción 1: Script de prueba incluido

```bash
npm run test
```

Este script ejecuta 5 casos de prueba predefinidos y muestra las respuestas.

### Opción 2: cURL

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "¿Qué es un vino Fino?",
    "language": "es"
  }'
```

### Opción 3: Postman / Insomnia

**Endpoint**: `POST http://localhost:3000/api/chat`

**Headers**:
```
Content-Type: application/json
```

**Body** (JSON):
```json
{
  "message": "¿Qué es un vino Fino y a qué temperatura debo servirlo?",
  "language": "es",
  "conversationHistory": []
}
```

**Respuesta esperada**:
```json
{
  "response": "El Fino es un vino generoso seco, pálido y delicado...",
  "sources": [
    "Fichas de productos DO Jerez",
    "Glosario técnico de vinos de Jerez",
    "Consejo Regulador DO Jerez-Xérès-Sherry"
  ],
  "language": "es"
}
```

## 📡 Endpoints disponibles

### `GET /health`

Health check del servidor.

**Respuesta**:
```json
{
  "status": "ok",
  "timestamp": "2026-08-30T10:00:00.000Z",
  "uptime": 123.456,
  "environment": "development"
}
```

### `GET /api`

Información de la API.

**Respuesta**:
```json
{
  "name": "DO Jerez Backend API",
  "version": "1.0.0",
  "endpoints": { ... },
  "supportedLanguages": ["es", "en", "fr", "de", "pt", "it", "zh", "ja"]
}
```

### `GET /api/content`

Estadísticas del contenido cargado (útil para debugging).

**Respuesta**:
```json
{
  "products": 14,
  "producers": 3,
  "glossary": 25,
  "productCategories": ["sherry", "vinegar", "vermouth"],
  "productTypes": ["fino", "manzanilla", "oloroso", ...]
}
```

### `POST /api/chat`

Endpoint principal del asistente conversacional.

**Request**:
```typescript
{
  message: string;           // Mensaje del usuario
  language: Language;        // 'es' | 'en' | 'fr' | 'de' | 'pt' | 'it' | 'zh' | 'ja'
  conversationHistory?: Message[];  // Historial opcional
}
```

**Response**:
```typescript
{
  response: string;          // Respuesta del asistente
  sources?: string[];        // Fuentes consultadas
  language: Language;        // Idioma de la respuesta
}
```

## 🔧 Integración con la app móvil

### 1. Configurar la URL del backend en la app

En tu app React Native, crea un archivo de configuración:

```typescript
// src/config/api.ts
export const API_CONFIG = {
  baseURL: __DEV__ 
    ? 'http://localhost:3000'  // Desarrollo
    : 'https://tu-dominio.com', // Producción
  endpoints: {
    chat: '/api/chat',
    health: '/health'
  }
};
```

### 2. Crear un servicio de chat

```typescript
// src/services/chatService.ts
import { API_CONFIG } from '../config/api';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatRequest {
  message: string;
  language: string;
  conversationHistory?: ChatMessage[];
}

export interface ChatResponse {
  response: string;
  sources?: string[];
  language: string;
}

export async function sendChatMessage(
  message: string,
  language: string,
  history: ChatMessage[] = []
): Promise<ChatResponse> {
  const response = await fetch(
    `${API_CONFIG.baseURL}${API_CONFIG.endpoints.chat}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        language,
        conversationHistory: history
      })
    }
  );

  if (!response.ok) {
    throw new Error('Failed to send message');
  }

  return response.json();
}
```

### 3. Usar en un componente

```typescript
// src/screens/ChatScreen.tsx
import { sendChatMessage } from '../services/chatService';

const ChatScreen = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async (text: string) => {
    setLoading(true);
    
    try {
      const response = await sendChatMessage(
        text,
        'es', // o detectar del dispositivo
        messages
      );
      
      setMessages([
        ...messages,
        { role: 'user', content: text },
        { role: 'assistant', content: response.response }
      ]);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  // ... resto del componente
};
```

## 🔒 Seguridad

### API Key de Claude

- ✅ **Correcto**: La API key está en el backend (`.env`)
- ❌ **Incorrecto**: Nunca pongas la API key en el código del cliente móvil

### Rate Limiting

El servidor incluye rate limiting por defecto:
- **Ventana**: 15 minutos
- **Máximo**: 100 requests por IP

Configurable en `.env`:
```env
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### CORS

Configura los orígenes permitidos en `.env`:
```env
ALLOWED_ORIGINS=http://localhost:8081,exp://192.168.1.100:8081
```

Para producción, añade tu dominio:
```env
ALLOWED_ORIGINS=https://tu-app.com,https://www.tu-app.com
```

## 🐛 Troubleshooting

### Error: "ANTHROPIC_API_KEY environment variable is required"

**Solución**: Asegúrate de que el archivo `.env` existe y contiene tu API key:
```bash
cat .env | grep ANTHROPIC_API_KEY
```

### Error: "Failed to load system prompt"

**Solución**: Verifica que existe el archivo del system prompt:
```bash
ls -la ../docs/ia-conversacional/system-prompt-v1.md
```

### Error: "No content loaded"

**Solución**: Verifica que existen los archivos JSON de contenido:
```bash
ls -la ../docs/data/products/sherry/
ls -la ../docs/data/producers/
ls -la ../docs/data/glossary/
```

### El servidor no arranca en el puerto 3000

**Solución**: Cambia el puerto en `.env`:
```env
PORT=3001
```

### Rate limit alcanzado durante pruebas

**Solución**: Aumenta el límite en `.env` para desarrollo:
```env
RATE_LIMIT_MAX_REQUESTS=1000
```

## 📊 Logs y debugging

El servidor muestra logs detallados en consola:

```
🚀 Starting DO Jerez Backend API...
📍 Environment: development
📚 Loading content from: /path/to/docs/data
✅ Content loaded successfully:
   - Products: 14
   - Producers: 3
   - Glossary terms: 25
🔌 Testing Claude API connection...
✅ Claude API connection successful
✅ Server running on http://localhost:3000
📡 API available at http://localhost:3000/api
💬 Chat endpoint: POST http://localhost:3000/api/chat
```

Para cada request de chat:
```
🔍 Searching content for query: "¿Qué es un Fino?" (es)
📚 Retrieved: 1 products, 0 producers, 2 terms
🤖 Generating response with Claude...
```

## 🚀 Despliegue a producción

### Opción 1: Railway / Render / Fly.io

1. Crea una cuenta en la plataforma elegida
2. Conecta tu repositorio
3. Configura las variables de entorno (especialmente `ANTHROPIC_API_KEY`)
4. Despliega

### Opción 2: VPS (DigitalOcean, AWS, etc.)

```bash
# En el servidor
git clone <tu-repo>
cd backend
npm install
npm run build

# Configurar .env con las variables de producción
nano .env

# Usar PM2 para mantener el proceso vivo
npm install -g pm2
pm2 start dist/index.js --name do-jerez-api
pm2 save
pm2 startup
```

### Variables de entorno para producción

```env
NODE_ENV=production
PORT=3000
ANTHROPIC_API_KEY=sk-ant-api03-...
ALLOWED_ORIGINS=https://tu-app.com
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

## 📝 Notas para el equipo

### Arquitectura RAG

El sistema RAG funciona en 3 pasos:

1. **Recuperación**: Búsqueda por keywords en el contenido JSON cargado en memoria
2. **Contexto**: Construcción de un contexto relevante con los resultados
3. **Generación**: Claude genera la respuesta usando el system prompt + contexto + pregunta

### Mejoras futuras

- [ ] Embeddings vectoriales para búsqueda semántica más precisa
- [ ] Base de datos para persistir conversaciones
- [ ] Autenticación de usuarios
- [ ] Caché de respuestas frecuentes
- [ ] Métricas y analytics
- [ ] Tests automatizados (Jest)
- [ ] Streaming de respuestas (SSE)

### Mantenimiento del contenido

El contenido se carga al iniciar el servidor. Para actualizar:

1. Edita los archivos JSON en `docs/data/`
2. Reinicia el servidor
3. El nuevo contenido estará disponible inmediatamente

Para recargar sin reiniciar (futuro):
```typescript
// TODO: Implementar endpoint POST /api/reload-content
```

## 📄 Licencia

Ver LICENSE en la raíz del proyecto.

## 🤝 Contribuir

Ver CONTRIBUTING.md en la raíz del proyecto.

## 📞 Soporte

Para problemas o preguntas:
- Abre un issue en GitHub
- Contacta al equipo de backend

---

**Última actualización**: 2026-08-30  
**Versión**: 1.0.0  
**Mantenido por**: Agente backend-api
