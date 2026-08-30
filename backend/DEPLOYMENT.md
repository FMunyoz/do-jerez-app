# Guía de Despliegue - DO Jerez Backend

Guía paso a paso para desplegar el backend en producción.

## 🎯 Opciones de despliegue

### Recomendadas (más fáciles)

1. **Railway** ⭐ - La más simple, deploy automático desde Git
2. **Render** - Free tier generoso, muy fácil
3. **Fly.io** - Buena latencia global, edge deployment

### Alternativas

4. **DigitalOcean App Platform** - Predecible, buen precio
5. **AWS Elastic Beanstalk** - Más complejo, máxima flexibilidad
6. **Heroku** - Clásico, pero más caro

---

## 🚀 Opción 1: Railway (Recomendado)

### Ventajas
- Deploy automático desde Git
- Free tier: $5 de crédito/mes
- Setup en 5 minutos
- Logs y monitoring incluidos

### Pasos

1. **Crear cuenta en Railway**
   - Ve a [railway.app](https://railway.app)
   - Sign up con GitHub

2. **Crear nuevo proyecto**
   - Click en "New Project"
   - Selecciona "Deploy from GitHub repo"
   - Conecta tu repositorio `do-jerez-app`

3. **Configurar el servicio**
   - Railway detectará automáticamente Node.js
   - Configura el directorio raíz: `backend`
   - Build command: `npm install && npm run build`
   - Start command: `npm start`

4. **Configurar variables de entorno**
   - En el dashboard, ve a "Variables"
   - Añade:
     ```
     ANTHROPIC_API_KEY=sk-ant-api03-...
     NODE_ENV=production
     PORT=3000
     ALLOWED_ORIGINS=https://tu-app.com
     RATE_LIMIT_WINDOW_MS=900000
     RATE_LIMIT_MAX_REQUESTS=100
     ```

5. **Desplegar**
   - Railway desplegará automáticamente
   - Obtendrás una URL: `https://tu-proyecto.up.railway.app`

6. **Verificar**
   ```bash
   curl https://tu-proyecto.up.railway.app/health
   ```

### Configuración adicional

**Custom domain** (opcional):
- Settings → Domains → Add Custom Domain
- Configura DNS según instrucciones

**Logs**:
- View → Logs (en tiempo real)

**Métricas**:
- View → Metrics (CPU, RAM, requests)

---

## 🚀 Opción 2: Render

### Ventajas
- Free tier: 750 horas/mes
- SSL automático
- Auto-deploy desde Git
- Fácil configuración

### Pasos

1. **Crear cuenta en Render**
   - Ve a [render.com](https://render.com)
   - Sign up con GitHub

2. **Crear Web Service**
   - Dashboard → New → Web Service
   - Conecta tu repositorio
   - Selecciona la rama (main/master)

3. **Configurar el servicio**
   - Name: `do-jerez-backend`
   - Root Directory: `backend`
   - Environment: `Node`
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
   - Plan: Free (o Starter si necesitas más)

4. **Variables de entorno**
   - En "Environment", añade:
     ```
     ANTHROPIC_API_KEY=sk-ant-api03-...
     NODE_ENV=production
     ALLOWED_ORIGINS=https://tu-app.com
     ```

5. **Desplegar**
   - Click "Create Web Service"
   - Render desplegará automáticamente
   - URL: `https://do-jerez-backend.onrender.com`

6. **Verificar**
   ```bash
   curl https://do-jerez-backend.onrender.com/health
   ```

### Notas importantes

- **Free tier**: El servicio se "duerme" después de 15 minutos de inactividad
- Primera request después de dormir: ~30 segundos (cold start)
- Para evitar esto: Upgrade a plan Starter ($7/mes)

---

## 🚀 Opción 3: Fly.io

### Ventajas
- Edge deployment (baja latencia global)
- Free tier: 3 VMs pequeñas
- Dockerfile o buildpacks
- CLI potente

### Pasos

1. **Instalar Fly CLI**
   ```bash
   # macOS
   brew install flyctl
   
   # Linux
   curl -L https://fly.io/install.sh | sh
   
   # Windows
   iwr https://fly.io/install.ps1 -useb | iex
   ```

2. **Login**
   ```bash
   flyctl auth login
   ```

3. **Crear app**
   ```bash
   cd backend
   flyctl launch
   ```
   
   Responde las preguntas:
   - App name: `do-jerez-backend`
   - Region: Elige la más cercana a tus usuarios
   - PostgreSQL: No
   - Redis: No

4. **Configurar variables de entorno**
   ```bash
   flyctl secrets set ANTHROPIC_API_KEY=sk-ant-api03-...
   flyctl secrets set NODE_ENV=production
   flyctl secrets set ALLOWED_ORIGINS=https://tu-app.com
   ```

5. **Desplegar**
   ```bash
   flyctl deploy
   ```

6. **Verificar**
   ```bash
   curl https://do-jerez-backend.fly.dev/health
   ```

### Comandos útiles

```bash
# Ver logs
flyctl logs

# Ver status
flyctl status

# Abrir dashboard
flyctl dashboard

# Escalar (más instancias)
flyctl scale count 2
```

---

## 🔧 Configuración post-despliegue

### 1. Actualizar URL en la app móvil

```typescript
// src/config/api.ts
const PROD_API_URL = 'https://tu-backend.railway.app'; // o render.com, fly.dev

export const API_CONFIG = {
  baseURL: __DEV__ ? 'http://localhost:3000' : PROD_API_URL,
  // ...
};
```

### 2. Configurar CORS

Asegúrate de que `ALLOWED_ORIGINS` incluye tu dominio de producción:

```env
ALLOWED_ORIGINS=https://tu-app.com,https://www.tu-app.com
```

### 3. Configurar monitoring (opcional pero recomendado)

**Sentry** (errores):
```bash
npm install @sentry/node
```

```typescript
// src/index.ts
import * as Sentry from '@sentry/node';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
});
```

**Uptime monitoring**:
- [UptimeRobot](https://uptimerobot.com) (gratis)
- [Pingdom](https://www.pingdom.com)
- Configura check cada 5 minutos a `/health`

### 4. Configurar límites de gasto en Anthropic

1. Ve a [console.anthropic.com](https://console.anthropic.com)
2. Settings → Billing
3. Configura "Spending Limit" (ej: $10/mes)
4. Configura alertas de email

---

## 📊 Monitoreo y logs

### Logs en producción

**Railway**:
```bash
# Instalar CLI
npm install -g @railway/cli

# Login
railway login

# Ver logs
railway logs
```

**Render**:
- Dashboard → tu servicio → Logs

**Fly.io**:
```bash
flyctl logs
```

### Métricas importantes

Monitorea:
- **Requests/minuto**: Debería ser < 100 (rate limit)
- **Response time**: Debería ser < 5 segundos
- **Error rate**: Debería ser < 1%
- **Memory usage**: Debería ser < 200MB
- **CPU usage**: Debería ser < 50%

### Alertas recomendadas

Configura alertas para:
- ❌ Servicio caído (health check falla)
- ⚠️ Error rate > 5%
- ⚠️ Response time > 10 segundos
- ⚠️ Memory usage > 80%

---

## 🔒 Seguridad en producción

### Checklist

- [ ] `NODE_ENV=production` configurado
- [ ] `ANTHROPIC_API_KEY` en variables de entorno (no en código)
- [ ] CORS configurado con dominios específicos (no `*`)
- [ ] Rate limiting activado
- [ ] HTTPS habilitado (automático en Railway/Render/Fly)
- [ ] Logs no contienen información sensible
- [ ] Límites de gasto configurados en Anthropic

### Variables de entorno obligatorias

```env
ANTHROPIC_API_KEY=sk-ant-api03-...  # ⚠️ OBLIGATORIO
NODE_ENV=production                  # ⚠️ OBLIGATORIO
ALLOWED_ORIGINS=https://tu-app.com   # ⚠️ OBLIGATORIO
```

### Variables opcionales (con defaults)

```env
PORT=3000
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
CLAUDE_MODEL=claude-3-5-sonnet-20241022
CLAUDE_MAX_TOKENS=4096
CLAUDE_TEMPERATURE=0.7
```

---

## 💰 Costos estimados

### Backend hosting

| Plataforma | Free Tier | Paid (básico) |
|------------|-----------|---------------|
| Railway | $5 crédito/mes | ~$5-10/mes |
| Render | 750 horas/mes | $7/mes |
| Fly.io | 3 VMs pequeñas | ~$5-10/mes |

### Claude API

Basado en **Claude 3.5 Sonnet**:
- Input: ~$3 por millón de tokens
- Output: ~$15 por millón de tokens

**Estimación por request**:
- Input: ~1000 tokens → $0.003
- Output: ~500 tokens → $0.0075
- **Total: ~$0.01 por request**

**Estimación mensual**:
- 1,000 requests/mes: ~$10
- 10,000 requests/mes: ~$100
- 100,000 requests/mes: ~$1,000

**Recomendación**: Empieza con límite de $10-20/mes en Anthropic console.

---

## 🐛 Troubleshooting en producción

### Error: "ANTHROPIC_API_KEY environment variable is required"

**Causa**: Variable de entorno no configurada

**Solución**:
```bash
# Railway
railway variables set ANTHROPIC_API_KEY=sk-ant-api03-...

# Render
# Dashboard → Environment → Add Variable

# Fly.io
flyctl secrets set ANTHROPIC_API_KEY=sk-ant-api03-...
```

### Error: "Failed to load system prompt"

**Causa**: Archivo `docs/ia-conversacional/system-prompt-v1.md` no encontrado

**Solución**: Verifica que el directorio `docs/` está incluido en el deploy:
- Railway/Render: Asegúrate de que el root directory es correcto
- Fly.io: Verifica `.dockerignore` no excluye `docs/`

### Error: "No content loaded"

**Causa**: Archivos JSON en `docs/data/` no encontrados

**Solución**: Similar al anterior, verifica que `docs/data/` está incluido

### Error 503: Service Unavailable

**Causa**: Claude API timeout o rate limit

**Solución**:
- Verifica límites en Anthropic console
- Aumenta timeout si es necesario
- Implementa retry logic

### Cold starts lentos (Render free tier)

**Causa**: Servicio se duerme después de 15 minutos

**Solución**:
- Upgrade a plan Starter ($7/mes)
- O usa un cron job para hacer ping cada 10 minutos:
  ```bash
  # Cron job (crontab -e)
  */10 * * * * curl https://tu-backend.onrender.com/health
  ```

---

## 🔄 CI/CD (opcional)

### GitHub Actions

Crea `.github/workflows/deploy.yml`:

```yaml
name: Deploy Backend

on:
  push:
    branches: [main]
    paths:
      - 'backend/**'

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '20'
      
      - name: Install dependencies
        run: |
          cd backend
          npm ci
      
      - name: Run tests
        run: |
          cd backend
          npm test
      
      - name: Build
        run: |
          cd backend
          npm run build
      
      # Deploy to Railway/Render/Fly según tu elección
```

---

## ✅ Checklist de despliegue

### Pre-despliegue
- [ ] Tests locales pasando (`npm run test`)
- [ ] Build local exitoso (`npm run build`)
- [ ] Variables de entorno documentadas
- [ ] API key de Claude obtenida
- [ ] Límites de gasto configurados en Anthropic

### Despliegue
- [ ] Plataforma elegida (Railway/Render/Fly)
- [ ] Proyecto creado
- [ ] Variables de entorno configuradas
- [ ] Deploy exitoso
- [ ] Health check responde OK

### Post-despliegue
- [ ] URL de producción actualizada en app móvil
- [ ] CORS configurado correctamente
- [ ] Monitoring configurado
- [ ] Alertas configuradas
- [ ] Logs accesibles
- [ ] Documentación actualizada con URL de producción

---

## 📞 Soporte

Si tienes problemas durante el despliegue:

1. Revisa los logs de la plataforma
2. Verifica que todas las variables de entorno están configuradas
3. Prueba el health check: `curl https://tu-backend.com/health`
4. Contacta al equipo de backend (@backend-api)

---

**Última actualización**: 2026-08-30  
**Versión**: 1.0.0  
**Mantenido por**: @backend-api
