# Progreso de Traducción - Fase 3

**Fecha inicio:** 28/08/2026 14:00 UTC  
**Última actualización:** 29/08/2026 12:30 UTC

## ⚠️ Tareas QA Pendientes (No Bloqueantes)

### Revisión Nativa de Disclaimer Vermouth (CN/JA)
- **Producto**: Vermouth de Jerez
- **Idiomas**: Chino simplificado (zh) y Japonés (ja)
- **Campo**: `do.disclaimer` (aviso "sin DO")
- **Estado**: Traducido por IA, pendiente de revisión por hablante nativo del sector
- **Prioridad**: Media (no bloqueante para desarrollo, crítico antes de producción)
- **Razón**: El disclaimer es un texto legal/técnico sensible que debe sonar natural y preciso en mercados asiáticos clave
- **Acción requerida**: Contratar revisor nativo sommelier/sector vitivinícola para CN y JA antes de release público

---

## Estado Actual

### ✅ Completadas (8/19)
1. **fino.json** - 8 idiomas completos ✅
2. **manzanilla.json** - 8 idiomas completos ✅
3. **amontillado.json** - 8 idiomas completos ✅
4. **oloroso.json** - 8 idiomas completos ✅
5. **palo-cortado.json** - 8 idiomas completos ✅
6. **pedro-ximenez.json** - 8 idiomas completos ✅
7. **vermouth-jerez.json** - 8 idiomas completos ⚠️ **Disclaimer CN/JA pendiente de revisión nativa (ver QA arriba)**
8. **cream.json** - 8 idiomas completos ✅ **PRIORIDAD ALTA - Completado y migrado a patrón i18n simétrico**

### 🔄 En Proceso (11/19)

**Vinos de Jerez (5 pendientes):**
- moscatel.json
- medium.json
- pale-cream.json
- vos.json
- vors.json

**Vinagres (3 pendientes):**
- vinagre-jerez.json
- vinagre-jerez-reserva.json
- vinagre-jerez-gran-reserva.json

**Bodegas (3 pendientes):**
- dios-baco.json
- diez-merito.json
- xeranthia.json

## Próximos Pasos

**Orden de prioridad actualizado:**
1. ✅ ~~Vinos principales (Fino, Manzanilla, Amontillado, Oloroso, Palo Cortado, Pedro Ximénez)~~ **COMPLETADO**
2. ✅ ~~Cream (prioridad alta)~~ **COMPLETADO**
3. **Bloque 3**: 3 fichas de bodega (Dios Baco, Diez Mérito, Xeranthia)
4. **Bloque 4** (vía script): Moscatel, Medium, Pale Cream, VOS, VORS, y los 3 vinagres

---

## 📋 Cambios Recientes (29/08/2026 12:30 UTC)

### ✅ Estandarización i18n completada (Opción B)
- **Schema actualizado**: `docs/schemas/product-card.schema.json` ahora usa patrón simétrico para `do.disclaimer` (8 idiomas al mismo nivel, sin casos especiales para español)
- **Fichas migradas**: Vermouth de Jerez migrado de `disclaimer` (string ES) + `disclaimerTranslations` (objeto) → `disclaimer` (objeto simétrico con 8 idiomas)
- **Regla documentada**: `.opencode/agents/backend-api.md` ahora incluye "Patrón i18n estándar del proyecto" para que todo contenido futuro nazca con este patrón
- **Cream verificado**: Correcto con `disclaimer: null` (tiene DO protegida, no necesita disclaimer)
