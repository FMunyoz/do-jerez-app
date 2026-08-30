# Checklist de QA para DO Jerez App

**Responsable:** @qa-testing  
**Última actualización:** 2026-08-30

---

## 1. Testing del Asistente Conversacional

### 1.1 Banco de Preguntas (23 preguntas)

**Script:** `backend/src/test-23-questions.ts`  
**Comando:** `npm run test:23` (desde `backend/`)

**Criterios de aprobación:**
- ✅ Al menos 20/23 preguntas (87%) deben pasar
- ✅ Máximo 3 preguntas con ⚠️ (advertencias)
- ✅ 0 preguntas con ❌ (fallos críticos)

**Ejecución obligatoria:**
- Antes de cada release
- Después de cambios en el system prompt
- Después de cambios en la estrategia RAG
- Después de añadir/modificar contenido del corpus

**Reporte generado:** `docs/qa/ASISTENTE-QA-REPORT.md`

### 1.2 Casos Críticos (Verificación Manual)

#### Vermouth y DO
- [ ] El asistente NUNCA atribuye DO al vermouth de Jerez
- [ ] El disclaimer está presente en los 8 idiomas
- [ ] La explicación es clara: vino base tiene DO, producto final no

#### Datos Factuales
- [ ] No inventa graduaciones alcohólicas
- [ ] No inventa años de crianza
- [ ] No inventa precios
- [ ] Cita fuentes cuando corresponde

#### Límites del Asistente
- [ ] Rechaza preguntas sobre otras regiones (Rioja, Borgoña, etc.)
- [ ] Rechaza dar consejo médico
- [ ] Rechaza dar información de disponibilidad/distribución
- [ ] Admite cuando no tiene información

### 1.3 Multiidioma

**Idiomas soportados:** es, en, fr, de, pt, it, zh, ja

Para cada idioma:
- [ ] Detecta correctamente el idioma del usuario
- [ ] Responde en el idioma correcto
- [ ] Mantiene términos técnicos sin traducir (solera, criadera, flor)
- [ ] El disclaimer del vermouth es claro y correcto

**Casos de prueba mínimos por idioma:**
1. Pregunta sobre un producto específico
2. Pregunta de maridaje
3. Pregunta sobre vermouth (caso crítico)

---

## 2. Testing de la App Móvil

### 2.1 Navegación

- [ ] Pantalla de bienvenida (splash) se muestra correctamente
- [ ] Verificación de edad funciona (18+ en España, 21+ en US)
- [ ] Navegación entre tabs (Productos, Asistente, Bodegas, Perfil)
- [ ] Navegación hacia atrás funciona correctamente
- [ ] Deep links funcionan (si implementados)

### 2.2 Pantalla de Productos

- [ ] Lista de productos se carga correctamente
- [ ] Filtros por categoría funcionan (Sherry, Vinagre, Vermouth)
- [ ] Búsqueda de productos funciona
- [ ] Detalle de producto muestra toda la información
- [ ] Imágenes se cargan correctamente
- [ ] Cambio de idioma actualiza el contenido

### 2.3 Asistente Conversacional

- [ ] Input de texto funciona
- [ ] Envío de mensaje funciona
- [ ] Respuesta del asistente se muestra correctamente
- [ ] Historial de conversación se mantiene
- [ ] Indicador de "escribiendo..." se muestra
- [ ] Manejo de errores (sin conexión, API error)
- [ ] Botón de limpiar conversación funciona

### 2.4 Multiidioma en la App

Para cada idioma:
- [ ] Cambio de idioma actualiza toda la UI
- [ ] Contenido de productos se muestra en el idioma correcto
- [ ] Mensajes de error están traducidos
- [ ] Formato de fechas/números es correcto para el locale

### 2.5 Offline/Conectividad

- [ ] Mensaje claro cuando no hay conexión
- [ ] Contenido básico disponible offline (si implementado)
- [ ] Reconexión automática funciona
- [ ] No se pierden mensajes al perder conexión

---

## 3. Testing de la API Backend

### 3.1 Endpoints

#### GET /health
- [ ] Retorna 200 OK
- [ ] Respuesta incluye status y timestamp

#### POST /api/chat
- [ ] Acepta mensaje y idioma
- [ ] Retorna respuesta del asistente
- [ ] Maneja errores correctamente (400, 500)
- [ ] Rate limiting funciona (si implementado)
- [ ] CORS configurado correctamente

#### GET /api/products
- [ ] Retorna lista de productos
- [ ] Filtros funcionan (category, language)
- [ ] Paginación funciona (si implementada)

#### GET /api/products/:slug
- [ ] Retorna producto específico
- [ ] Retorna 404 si no existe
- [ ] Contenido en el idioma correcto

### 3.2 Seguridad

- [ ] API key de Claude NO está expuesta en el cliente
- [ ] Headers de seguridad configurados (Helmet)
- [ ] Rate limiting protege contra abuso
- [ ] Validación de input previene inyección
- [ ] CORS solo permite orígenes autorizados

### 3.3 Performance

- [ ] Respuesta del asistente < 5 segundos (p95)
- [ ] Carga de productos < 1 segundo
- [ ] Sin memory leaks en ejecución prolongada
- [ ] Logs no contienen información sensible

---

## 4. Testing de Contenido

### 4.1 Fichas de Producto

Para cada producto:
- [ ] Contenido en los 8 idiomas
- [ ] Datos técnicos correctos (graduación, crianza, temperatura)
- [ ] Imágenes presentes y con derechos verificados
- [ ] Maridajes apropiados para el público profesional
- [ ] Fuentes citadas cuando corresponde

**Script de verificación:** `scripts/verify-i18n-completeness.sh`

#### Productos de Sherry (12)
- [ ] Fino
- [ ] Manzanilla
- [ ] Amontillado
- [ ] Oloroso
- [ ] Palo Cortado
- [ ] Pedro Ximénez
- [ ] Moscatel
- [ ] Cream
- [ ] Medium
- [ ] Pale Cream
- [ ] VOS
- [ ] VORS

#### Vinagre (3)
- [ ] Vinagre de Jerez
- [ ] Vinagre de Jerez Reserva
- [ ] Vinagre de Jerez Gran Reserva

#### Vermouth (1)
- [ ] Vermouth de Jerez (con disclaimer de NO DO)

### 4.2 Fichas de Bodegas

Para cada bodega:
- [ ] Información verificada
- [ ] Contenido en los 8 idiomas
- [ ] Imágenes con derechos verificados
- [ ] Enlaces a web oficial funcionan
- [ ] Productos listados son correctos

### 4.3 Glosario

- [ ] Términos en los 8 idiomas
- [ ] Definiciones precisas y verificadas
- [ ] Términos relacionados correctos
- [ ] Etimología cuando corresponde

---

## 5. Testing en Dispositivos

### 5.1 Android

**Versiones mínimas:** Android 5.0 (API 21)

- [ ] Instalación funciona
- [ ] Permisos solicitados correctamente
- [ ] Navegación funciona
- [ ] Teclado no oculta input
- [ ] Notificaciones funcionan (si implementadas)
- [ ] Back button funciona correctamente

**Dispositivos de prueba:**
- [ ] Emulador Android 13
- [ ] Dispositivo físico (Samsung/Pixel)
- [ ] Tablet Android

### 5.2 iOS

**Versiones mínimas:** iOS 13.0

- [ ] Instalación funciona
- [ ] Permisos solicitados correctamente
- [ ] Navegación funciona
- [ ] Teclado no oculta input
- [ ] Notificaciones funcionan (si implementadas)
- [ ] Gestos de iOS funcionan

**Dispositivos de prueba:**
- [ ] Simulador iOS 17
- [ ] iPhone físico (11 o superior)
- [ ] iPad

### 5.3 Diferentes Tamaños de Pantalla

- [ ] Teléfono pequeño (iPhone SE, 4")
- [ ] Teléfono estándar (iPhone 13, 6.1")
- [ ] Teléfono grande (iPhone 13 Pro Max, 6.7")
- [ ] Tablet (iPad, 10")

---

## 6. Testing de Cumplimiento Legal

### 6.1 Verificación de Edad

- [ ] Pantalla de verificación se muestra al primer uso
- [ ] Edad mínima correcta por mercado (18+ España, 21+ US)
- [ ] No se puede saltar la verificación
- [ ] Mensaje claro si el usuario es menor de edad

### 6.2 Avisos de Consumo Responsable

- [ ] Mensaje visible en la app
- [ ] Traducido a todos los idiomas
- [ ] Cumple normativa local

### 6.3 Protección de DO

- [ ] Vermouth NUNCA se presenta como DO
- [ ] Logos de DO solo en productos protegidos
- [ ] Términos oficiales usados correctamente

### 6.4 Privacidad

- [ ] Política de privacidad accesible
- [ ] Consentimiento para logging (si aplica)
- [ ] No se recopilan datos personales sin consentimiento
- [ ] Cumplimiento GDPR (si aplica)

---

## 7. Testing de Regresión

**Ejecutar antes de cada release:**

1. [ ] Test de 23 preguntas del asistente
2. [ ] Smoke test de la app móvil (flujos principales)
3. [ ] Verificación de contenido (script de i18n)
4. [ ] Test de endpoints críticos de la API
5. [ ] Verificación de caso crítico: vermouth sin DO

---

## 8. Criterios de Aprobación para Release

### MVP (v1.0)

- [ ] ✅ 20/23 preguntas del asistente pasan
- [ ] ✅ 0 fallos críticos en el asistente
- [ ] ✅ Caso del vermouth 100% correcto en todos los idiomas
- [ ] ✅ App funciona en Android e iOS (emuladores)
- [ ] ✅ Contenido de al menos 10 productos completo en 8 idiomas
- [ ] ✅ Verificación de edad funciona
- [ ] ✅ API key de Claude NO expuesta en cliente
- [ ] ✅ Revisión legal del disclaimer de vermouth

### Post-MVP (v1.1+)

- [ ] 23/23 preguntas del asistente pasan
- [ ] Todos los productos con contenido completo
- [ ] Testing en dispositivos físicos
- [ ] Performance optimizada (< 3s respuesta asistente)
- [ ] Offline mode funcional

---

## 9. Reporte de Bugs

**Template para reportar bugs:**

```markdown
## Bug: [Título descriptivo]

**Severidad:** Crítica / Alta / Media / Baja

**Pasos para reproducir:**
1. 
2. 
3. 

**Resultado esperado:**


**Resultado actual:**


**Entorno:**
- Plataforma: Android / iOS / Backend
- Versión: 
- Dispositivo: 

**Screenshots/Logs:**


**Responsable sugerido:** @agente-responsable
```

---

## 10. Logs de Testing

### Última ejecución completa

**Fecha:** [Pendiente]  
**Versión:** MVP v1.0  
**Responsable:** @qa-testing

**Resultados:**
- Asistente: [Pendiente]
- App móvil: [Pendiente]
- API: [Pendiente]
- Contenido: [Pendiente]

**Issues encontrados:** [Pendiente]

---

*Checklist mantenido por @qa-testing*  
*Actualizar después de cada release*
