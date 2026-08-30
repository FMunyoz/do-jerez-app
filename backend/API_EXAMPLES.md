# Ejemplos de API - DO Jerez Backend

Ejemplos de requests y responses para todos los endpoints.

## 📡 Base URL

- **Desarrollo**: `http://localhost:3000`
- **Producción**: `https://tu-dominio.com` (actualizar cuando esté desplegado)

## 🔍 Endpoints

### 1. Health Check

Verifica que el servidor está funcionando.

**Request**:
```http
GET /health HTTP/1.1
Host: localhost:3000
```

**Response** (200 OK):
```json
{
  "status": "ok",
  "timestamp": "2026-08-30T10:30:00.000Z",
  "uptime": 3600.5,
  "environment": "development"
}
```

**cURL**:
```bash
curl http://localhost:3000/health
```

---

### 2. API Info

Información sobre la API y endpoints disponibles.

**Request**:
```http
GET /api HTTP/1.1
Host: localhost:3000
```

**Response** (200 OK):
```json
{
  "name": "DO Jerez Backend API",
  "version": "1.0.0",
  "description": "Backend API for DO Jerez App with Claude AI integration and RAG",
  "endpoints": {
    "health": "GET /health",
    "chat": "POST /api/chat",
    "content": "GET /api/content"
  },
  "supportedLanguages": [
    "es",
    "en",
    "fr",
    "de",
    "pt",
    "it",
    "zh",
    "ja"
  ]
}
```

**cURL**:
```bash
curl http://localhost:3000/api
```

---

### 3. Content Stats

Estadísticas del contenido cargado (útil para debugging).

**Request**:
```http
GET /api/content HTTP/1.1
Host: localhost:3000
```

**Response** (200 OK):
```json
{
  "products": 14,
  "producers": 3,
  "glossary": 25,
  "productCategories": [
    "sherry",
    "vinegar",
    "vermouth"
  ],
  "productTypes": [
    "fino",
    "manzanilla",
    "amontillado",
    "palo-cortado",
    "oloroso",
    "cream",
    "medium",
    "pale-cream",
    "pedro-ximenez",
    "moscatel",
    "vos",
    "vors",
    "vinagre-jerez",
    "vermouth-jerez"
  ]
}
```

**cURL**:
```bash
curl http://localhost:3000/api/content
```

---

### 4. Chat Endpoint

Endpoint principal del asistente conversacional.

#### Ejemplo 1: Pregunta simple sobre Fino

**Request**:
```http
POST /api/chat HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{
  "message": "¿Qué es un vino Fino?",
  "language": "es"
}
```

**Response** (200 OK):
```json
{
  "response": "El Fino es un vino generoso seco, pálido y delicado, criado bajo velo de flor. Es el más ligero de los vinos de Jerez, con notas almendradas y salinidad característica.\n\nSe elabora exclusivamente con uva Palomino Fino y se encabeza hasta 15-15,5% vol. para permitir el desarrollo del velo de flor, una capa de levaduras autóctonas que protege al vino de la oxidación durante toda su crianza en el sistema de criaderas y soleras.\n\nCaracterísticas principales:\n- Color: amarillo pajizo pálido\n- Nariz: levadura fresca, almendra cruda, aceitunas verdes\n- Boca: seco, ligero, con acidez viva y sabor almendrado persistente\n- Graduación: 15-18% (típicamente 15%)\n- Crianza: biológica, mínimo 2 años\n\nSe debe servir muy frío, entre 6-8°C, y consumir preferiblemente en 1-2 días tras abrir la botella.",
  "sources": [
    "Fichas de productos DO Jerez",
    "Glosario técnico de vinos de Jerez",
    "Consejo Regulador DO Jerez-Xérès-Sherry"
  ],
  "language": "es"
}
```

**cURL**:
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "¿Qué es un vino Fino?",
    "language": "es"
  }'
```

---

#### Ejemplo 2: Pregunta sobre maridaje

**Request**:
```http
POST /api/chat HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{
  "message": "Tengo jamón ibérico de bellota, ¿qué vino de Jerez me recomiendas?",
  "language": "es"
}
```

**Response** (200 OK):
```json
{
  "response": "Para jamón ibérico de bellota cortado a cuchillo, te recomiendo principalmente dos opciones:\n\n1. **Fino** (primera opción): Es el maridaje clásico y más equilibrado. Su perfil seco, ligero y con notas almendradas complementa perfectamente la grasa del jamón sin competir con sus matices. La salinidad del Fino realza los sabores del jamón. Servir muy frío (6-8°C).\n\n2. **Amontillado** (alternativa interesante): Si buscas algo con más cuerpo y complejidad, un Amontillado aporta notas de frutos secos (avellana, nuez) que armonizan con los matices del jamón de bellota. Su crianza mixta (biológica + oxidativa) le da estructura suficiente para el umami del jamón. Servir a 12-14°C.\n\nAmbos son excelentes opciones. El Fino es más refrescante y tradicional, mientras que el Amontillado ofrece mayor complejidad aromática. Depende del momento y tus preferencias personales.",
  "sources": [
    "Fichas de productos DO Jerez",
    "Consejo Regulador DO Jerez-Xérès-Sherry"
  ],
  "language": "es"
}
```

**cURL**:
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Tengo jamón ibérico de bellota, ¿qué vino de Jerez me recomiendas?",
    "language": "es"
  }'
```

---

#### Ejemplo 3: Pregunta técnica sobre solera

**Request**:
```http
POST /api/chat HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{
  "message": "¿Qué es el sistema de soleras y criaderas?",
  "language": "es"
}
```

**Response** (200 OK):
```json
{
  "response": "El sistema de criaderas y soleras es el método tradicional de crianza y envejecimiento de los vinos de Jerez. Es único en el mundo y fundamental para la identidad de estos vinos.\n\n**Estructura del sistema:**\n\n- **Solera**: Fila inferior de botas (barricas de roble americano de 600 litros) de donde se extrae el vino para su embotellado. Contiene el vino de mayor edad y complejidad del sistema.\n\n- **Criaderas**: Filas superiores de botas situadas por encima de la solera. Se numeran de abajo hacia arriba: primera criadera (la más cercana a la solera), segunda criadera, etc. Cada nivel contiene vino progresivamente más joven.\n\n**Operaciones clave:**\n\n1. **Saca**: Extracción de una porción de vino de la solera (nunca más de un tercio de cada bota) para embotellado.\n\n2. **Rocío**: Adición de vino más joven a las criaderas para reponer el volumen extraído. El vino de cada nivel se trasiega al nivel inferior.\n\n**Resultado**: Este sistema dinámico asegura la homogeneidad y continuidad del estilo del vino a lo largo del tiempo, mezclando vinos de diferentes añadas en un proceso de rejuvenecimiento constante.\n\nSegún el Consejo Regulador, la frecuencia y volumen de las sacas está regulada para mantener la calidad y características del vino.",
  "sources": [
    "Glosario técnico de vinos de Jerez",
    "Consejo Regulador DO Jerez-Xérès-Sherry"
  ],
  "language": "es"
}
```

**cURL**:
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "¿Qué es el sistema de soleras y criaderas?",
    "language": "es"
  }'
```

---

#### Ejemplo 4: Pregunta en inglés

**Request**:
```http
POST /api/chat HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{
  "message": "What is the difference between Fino and Manzanilla?",
  "language": "en"
}
```

**Response** (200 OK):
```json
{
  "response": "Both Fino and Manzanilla are biologically aged sherries under flor, but they have important differences:\n\n**Similarities:**\n- Both are made from Palomino Fino grapes\n- Both aged under flor (yeast layer)\n- Both fortified to 15-15.5% ABV\n- Both are pale, dry, and light-bodied\n- Both have almond and yeast notes\n\n**Key differences:**\n\n1. **Geographic origin:**\n   - Fino: Produced in Jerez de la Frontera and El Puerto de Santa María\n   - Manzanilla: Exclusively produced in Sanlúcar de Barrameda\n\n2. **Microclimate:**\n   - Manzanilla benefits from Sanlúcar's coastal microclimate (higher humidity, cooler temperatures)\n   - This allows the flor to develop more vigorously and persistently\n\n3. **Flavor profile:**\n   - Fino: More structured, almond-forward, with a fuller body\n   - Manzanilla: Lighter, more delicate, with pronounced salinity and a distinctive marine character (iodine notes)\n\n4. **Denomination of Origin:**\n   - Fino: DO Jerez-Xérès-Sherry\n   - Manzanilla: DO Manzanilla-Sanlúcar de Barrameda (separate DO)\n\nBoth should be served very cold (6-8°C) and pair excellently with seafood, but Manzanilla's salinity makes it particularly exceptional with raw oysters and shellfish.",
  "sources": [
    "Fichas de productos DO Jerez",
    "Consejo Regulador DO Jerez-Xérès-Sherry"
  ],
  "language": "en"
}
```

**cURL**:
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "What is the difference between Fino and Manzanilla?",
    "language": "en"
  }'
```

---

#### Ejemplo 5: Pregunta sobre vermouth (caso especial)

**Request**:
```http
POST /api/chat HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{
  "message": "Does vermouth from Jerez have a Denomination of Origin?",
  "language": "en"
}
```

**Response** (200 OK):
```json
{
  "response": "No, Vermouth from Jerez does NOT have its own Denomination of Origin.\n\nVermouth from Jerez is an aromatized wine that uses Sherry wine (which does have DO protection) as its base, but the final vermouth product is not covered by any DO.\n\nKey points:\n\n- **Base wine**: Made with DO Jerez-Xérès-Sherry wine as the base\n- **Product status**: Aromatized wine, not a protected designation product\n- **Production**: Each bodega creates its own recipe without standardized official regulation\n- **Quality**: While made with quality Sherry as a base, the vermouth itself has no DO protection\n\nThis is an important distinction: the Sherry wine used in its production has DO protection, but once it's transformed into vermouth with added botanicals and aromatics, it becomes a different product category without DO status.\n\nIf you're looking for DO-protected products from Jerez, stick to:\n- Sherry wines (DO Jerez-Xérès-Sherry)\n- Manzanilla (DO Manzanilla-Sanlúcar de Barrameda)\n- Brandy de Jerez\n- Vinagre de Jerez (DOP)",
  "sources": [
    "Fichas de productos DO Jerez",
    "Consejo Regulador DO Jerez-Xérès-Sherry"
  ],
  "language": "en"
}
```

**cURL**:
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Does vermouth from Jerez have a Denomination of Origin?",
    "language": "en"
  }'
```

---

#### Ejemplo 6: Con historial de conversación

**Request**:
```http
POST /api/chat HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{
  "message": "¿Y a qué temperatura debo servirlo?",
  "language": "es",
  "conversationHistory": [
    {
      "role": "user",
      "content": "¿Qué es un vino Fino?"
    },
    {
      "role": "assistant",
      "content": "El Fino es un vino generoso seco, pálido y delicado, criado bajo velo de flor..."
    }
  ]
}
```

**Response** (200 OK):
```json
{
  "response": "El Fino debe servirse muy frío, entre **6-8°C**.\n\nRecomendaciones de servicio:\n\n1. **Temperatura ideal**: 7°C es el punto óptimo\n2. **Enfriamiento**: Mete la botella en la nevera al menos 2 horas antes, o 20-30 minutos en un cubo con hielo y agua\n3. **Copa**: Usa copa de vino blanco tipo tulipa o catavinos tradicional\n4. **Consumo tras apertura**: Preferiblemente en 1-2 días; el Fino pierde frescura rápidamente al cesar la protección del velo de flor\n5. **Conservación**: Una vez abierto, guárdalo en la nevera bien cerrado\n\n**Para servicio profesional en restauración:**\n- Considera formatos de media botella para mantener la frescura\n- Usa sistemas de preservación con gas inerte si sirves por copas\n- El Fino 'en rama' (sin filtrar) ofrece mayor expresividad pero menor estabilidad\n\nLa temperatura fría es crucial para apreciar su frescura, notas almendradas y salinidad característica.",
  "sources": [
    "Fichas de productos DO Jerez",
    "Consejo Regulador DO Jerez-Xérès-Sherry"
  ],
  "language": "es"
}
```

**cURL**:
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "¿Y a qué temperatura debo servirlo?",
    "language": "es",
    "conversationHistory": [
      {
        "role": "user",
        "content": "¿Qué es un vino Fino?"
      },
      {
        "role": "assistant",
        "content": "El Fino es un vino generoso seco, pálido y delicado, criado bajo velo de flor..."
      }
    ]
  }'
```

---

## ❌ Errores

### Error 400: Bad Request - Mensaje faltante

**Request**:
```http
POST /api/chat HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{
  "language": "es"
}
```

**Response** (400 Bad Request):
```json
{
  "error": "Invalid request",
  "message": "Message is required and must be a string"
}
```

---

### Error 400: Bad Request - Idioma inválido

**Request**:
```http
POST /api/chat HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{
  "message": "¿Qué es un Fino?",
  "language": "xx"
}
```

**Response** (400 Bad Request):
```json
{
  "error": "Invalid request",
  "message": "Valid language is required (es, en, fr, de, pt, it, zh, ja)"
}
```

---

### Error 429: Too Many Requests

**Response** (429 Too Many Requests):
```json
{
  "error": "Too many requests from this IP, please try again later."
}
```

**Headers**:
```
RateLimit-Limit: 100
RateLimit-Remaining: 0
RateLimit-Reset: 1693401600
```

---

### Error 500: Internal Server Error

**Response** (500 Internal Server Error):
```json
{
  "error": "Internal server error",
  "message": "Claude API error: ..."
}
```

---

## 🧪 Testing con diferentes herramientas

### Postman Collection

Importa esta colección en Postman:

```json
{
  "info": {
    "name": "DO Jerez Backend API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Health Check",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "{{baseUrl}}/health",
          "host": ["{{baseUrl}}"],
          "path": ["health"]
        }
      }
    },
    {
      "name": "Chat - Pregunta sobre Fino",
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"message\": \"¿Qué es un vino Fino?\",\n  \"language\": \"es\"\n}"
        },
        "url": {
          "raw": "{{baseUrl}}/api/chat",
          "host": ["{{baseUrl}}"],
          "path": ["api", "chat"]
        }
      }
    }
  ],
  "variable": [
    {
      "key": "baseUrl",
      "value": "http://localhost:3000"
    }
  ]
}
```

### HTTPie

```bash
# Health check
http GET localhost:3000/health

# Chat request
http POST localhost:3000/api/chat \
  message="¿Qué es un vino Fino?" \
  language="es"
```

### JavaScript/Fetch

```javascript
// Health check
fetch('http://localhost:3000/health')
  .then(res => res.json())
  .then(data => console.log(data));

// Chat request
fetch('http://localhost:3000/api/chat', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    message: '¿Qué es un vino Fino?',
    language: 'es'
  })
})
  .then(res => res.json())
  .then(data => console.log(data));
```

---

**Última actualización**: 2026-08-30  
**Versión**: 1.0.0
