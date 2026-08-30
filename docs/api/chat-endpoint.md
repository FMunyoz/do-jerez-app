# Chat Endpoint Documentation

**Version:** 1.0.0  
**Last Updated:** 2026-08-30

---

## Overview

The `/api/chat` endpoint provides conversational AI capabilities for the DO Jerez mobile app. It uses Claude AI with RAG (Retrieval-Augmented Generation) to answer questions about Jerez wines, brandy, vinegar, and vermouth.

**Key Features:**
- Multi-language support (8 languages)
- RAG-based context retrieval from verified sources
- Rate limiting and timeout protection
- Conversation history support
- Source attribution for verified information

---

## Endpoint

```
POST /api/chat
```

**Base URL:** `http://localhost:3000` (development)

---

## Authentication

Currently, no authentication is required. Rate limiting is applied per IP address.

---

## Rate Limiting

- **Limit:** 20 requests per minute per IP
- **Window:** 60 seconds
- **Response on limit exceeded:** HTTP 429 with error message

---

## Request

### Headers

```
Content-Type: application/json
```

### Body Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `message` | string | Yes | User's message/question (max 2000 characters) |
| `language` | string | Yes | Language code: `es`, `en`, `fr`, `de`, `it`, `pt`, `ja`, `zh` |
| `conversationHistory` | array | No | Previous messages in the conversation (max 20 messages) |

#### ConversationHistory Message Format

```json
{
  "role": "user" | "assistant",
  "content": "string"
}
```

### Example Request

```json
{
  "message": "¿Qué es un Fino?",
  "language": "es"
}
```

### Example Request with History

```json
{
  "message": "¿Y a qué temperatura se sirve?",
  "language": "es",
  "conversationHistory": [
    {
      "role": "user",
      "content": "¿Qué es un Fino?"
    },
    {
      "role": "assistant",
      "content": "El Fino es un vino generoso seco de la DO Jerez-Xérès-Sherry..."
    }
  ]
}
```

---

## Response

### Success Response (200 OK)

```json
{
  "response": "string",
  "language": "string",
  "sources": ["string"] // optional
}
```

#### Fields

| Field | Type | Description |
|-------|------|-------------|
| `response` | string | AI-generated response in the requested language |
| `language` | string | Language code of the response |
| `sources` | array | Optional array of source attributions (e.g., "Consejo Regulador DO Jerez-Xérès-Sherry") |

#### Example Success Response

```json
{
  "response": "El Fino es un vino generoso seco de la DO Jerez-Xérès-Sherry con crianza biológica bajo velo de flor. Graduación típica: 15-15.5% vol. Se sirve muy frío, a 6-8°C, en copa tipo tulipa o catavinos tradicional.",
  "language": "es",
  "sources": [
    "Consejo Regulador DO Jerez-Xérès-Sherry"
  ]
}
```

---

## Error Responses

### 400 Bad Request - Validation Error

```json
{
  "error": "Validation failed",
  "details": [
    "message is required",
    "language must be one of: es, en, fr, de, it, pt, ja, zh"
  ]
}
```

**Common validation errors:**
- `message is required`
- `message must be a string`
- `message cannot be empty`
- `message cannot exceed 2000 characters`
- `language is required`
- `language must be one of: es, en, fr, de, it, pt, ja, zh`
- `conversationHistory must be an array`
- `conversationHistory cannot exceed 20 messages`
- `conversationHistory[i] must have role and content`
- `conversationHistory[i].role must be 'user' or 'assistant'`

### 429 Too Many Requests - Rate Limit Exceeded

```json
{
  "error": "Too many requests",
  "message": "You have exceeded the rate limit. Please try again later."
}
```

### 500 Internal Server Error - AI Service Error

```json
{
  "error": "AI service error",
  "message": "There was an error communicating with the AI service. Please try again later."
}
```

### 503 Service Unavailable - Timeout

```json
{
  "error": "Request timeout",
  "message": "The request took too long to process. Please try again."
}
```

**Timeout:** 60 seconds

---

## Multi-Language Support

The endpoint supports 8 languages:

| Code | Language | Example |
|------|----------|---------|
| `es` | Español | "¿Qué es un Fino?" |
| `en` | English | "What is a Fino?" |
| `fr` | Français | "Qu'est-ce qu'un Fino ?" |
| `de` | Deutsch | "Was ist ein Fino?" |
| `it` | Italiano | "Cos'è un Fino?" |
| `pt` | Português | "O que é um Fino?" |
| `ja` | 日本語 | "フィノとは何ですか？" |
| `zh` | 中文 | "什么是菲诺？" |

The AI assistant will respond in the same language as the request.

---

## RAG (Retrieval-Augmented Generation)

The endpoint uses RAG to retrieve relevant context before generating a response:

1. **Content Search:** The user's message is analyzed to find relevant:
   - Product information (wines, brandy, vinegar, vermouth)
   - Producer/bodega information
   - Glossary terms (technical terminology)

2. **Context Injection:** Retrieved content is injected into the AI prompt within `<contexto>` tags

3. **Source Attribution:** When information comes from official sources (e.g., Consejo Regulador), it's included in the `sources` array

---

## Example Usage

### cURL

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "¿Qué vino de Jerez recomiendas con jamón ibérico?",
    "language": "es"
  }'
```

### JavaScript (Fetch)

```javascript
const response = await fetch('http://localhost:3000/api/chat', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    message: '¿Qué vino de Jerez recomiendas con jamón ibérico?',
    language: 'es'
  })
});

const data = await response.json();
console.log(data.response);
```

### React Native (Expo)

```typescript
import { useState } from 'react';

const [response, setResponse] = useState('');

const sendMessage = async (message: string, language: string) => {
  try {
    const res = await fetch('http://localhost:3000/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        language
      })
    });
    
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    
    const data = await res.json();
    setResponse(data.response);
  } catch (error) {
    console.error('Chat error:', error);
  }
};
```

---

## Security Considerations

### API Key Protection

- The Claude API key is stored **only on the backend** in environment variables
- The mobile app **never** has direct access to the Claude API key
- All AI requests are proxied through this endpoint

### Rate Limiting

- 20 requests per minute per IP address
- Prevents abuse and controls costs
- Can be adjusted via `RATE_LIMIT_MAX_REQUESTS` environment variable

### Input Validation

- Message length limited to 2000 characters
- Conversation history limited to 20 messages
- Language must be one of the 8 supported codes
- All inputs are validated before processing

### Timeout Protection

- 60-second timeout on all requests
- Prevents hanging connections
- Returns 503 error on timeout

### Logging

- Request metadata is logged (timestamp, IP, language, message length)
- **Message content is NOT logged** for privacy
- Errors are logged with full details for debugging

---

## Configuration

All configuration is done via environment variables. See `backend/.env.example`:

```bash
# Anthropic Claude API Configuration
ANTHROPIC_API_KEY=sk-ant-api03-...your-key-here...

# Server Configuration
PORT=3000
NODE_ENV=development

# CORS Configuration (comma-separated origins)
ALLOWED_ORIGINS=http://localhost:8081,exp://192.168.1.100:8081

# Rate Limiting (for /api/chat endpoint)
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_MAX_REQUESTS=20

# Claude Configuration (as per system-prompt-v1.md section 2.2)
CLAUDE_MODEL=claude-sonnet-4-20250514
CLAUDE_MAX_TOKENS=1024
CLAUDE_TEMPERATURE=0.3
CLAUDE_TOP_P=0.9

# Chat API Configuration
CHAT_TIMEOUT_MS=60000
CHAT_MAX_MESSAGE_LENGTH=2000
CHAT_MAX_HISTORY_LENGTH=20
```

---

## Testing

### Health Check

```bash
curl http://localhost:3000/health
```

Expected response:
```json
{
  "status": "ok",
  "timestamp": "2026-08-30T10:00:00.000Z",
  "services": {
    "content": "ready",
    "claude": "ready"
  }
}
```

### Test Chat Request

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Hello, this is a test",
    "language": "en"
  }'
```

---

## Troubleshooting

### Error: "ANTHROPIC_API_KEY environment variable is required"

**Solution:** Set the `ANTHROPIC_API_KEY` in your `.env` file:
```bash
ANTHROPIC_API_KEY=sk-ant-api03-your-actual-key-here
```

### Error: "Too many requests"

**Solution:** You've exceeded the rate limit (20 requests/minute). Wait 60 seconds and try again.

### Error: "Request timeout"

**Solution:** The request took longer than 60 seconds. This can happen with:
- Very long conversation histories
- Complex queries requiring extensive RAG retrieval
- Claude API slowness

Try simplifying your query or reducing conversation history length.

### Error: "AI service error"

**Solution:** There's an issue with the Claude API. Check:
- Your API key is valid
- You have sufficient credits/quota
- The Claude API is operational (check status.anthropic.com)

---

## Changelog

### v1.0.0 (2026-08-30)

- Initial release
- Multi-language support (8 languages)
- RAG-based context retrieval
- Rate limiting (20 req/min)
- Timeout protection (60s)
- Conversation history support (max 20 messages)
- Source attribution

---

## Related Documentation

- **System Prompt:** `docs/ia-conversacional/system-prompt-v1.md`
- **Content Structure:** `docs/data/README.md`
- **Backend Architecture:** `backend/README.md`

---

## Support

For issues or questions:
1. Check this documentation
2. Review the system prompt documentation
3. Check backend logs for detailed error messages
4. Contact the backend team

---

*Last updated: 2026-08-30*
