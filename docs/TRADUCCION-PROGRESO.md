# Progreso de Traducción - Fase 3 y 4

**Fecha inicio:** 28/08/2026 14:00 UTC  
**Última actualización:** 29/08/2026 15:45 UTC  
**Estado:** ✅ **COMPLETADO**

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

### ✅ TODAS LAS FICHAS COMPLETADAS (19/19)

**Productos de Jerez (16 fichas):**
1. **fino.json** - 8 idiomas completos ✅
2. **manzanilla.json** - 8 idiomas completos ✅
3. **amontillado.json** - 8 idiomas completos ✅
4. **oloroso.json** - 8 idiomas completos ✅
5. **palo-cortado.json** - 8 idiomas completos ✅
6. **pedro-ximenez.json** - 8 idiomas completos ✅
7. **cream.json** - 8 idiomas completos ✅
8. **medium.json** - 8 idiomas completos ✅
9. **moscatel.json** - 8 idiomas completos ✅
10. **pale-cream.json** - 8 idiomas completos ✅
11. **vos.json** - 8 idiomas completos ✅
12. **vors.json** - 8 idiomas completos ✅
13. **vermouth-jerez.json** - 8 idiomas completos ⚠️ **Disclaimer CN/JA pendiente de revisión nativa (ver QA arriba)**
14. **vinagre-jerez.json** - 8 idiomas completos ✅
15. **vinagre-jerez-reserva.json** - 8 idiomas completos ✅
16. **vinagre-jerez-gran-reserva.json** - 8 idiomas completos ✅

**Fichas de Bodegas (3 fichas):**
17. **dios-baco.json** - 8 idiomas completos ✅
18. **diez-merito.json** - 8 idiomas completos ✅
19. **xeranthia.json** - 8 idiomas completos ✅

## ✅ Fases Completadas

**Orden de ejecución:**
1. ✅ **Fase 3** (28/08/2026): Vinos principales (Fino, Manzanilla, Amontillado, Oloroso, Palo Cortado, Pedro Ximénez) + Cream + Vermouth
2. ✅ **Fase 4** (29/08/2026): 
   - 5 vinos restantes (Moscatel, Medium, Pale Cream, VOS, VORS)
   - 3 vinagres (estándar, Reserva, Gran Reserva)
   - 3 fichas de bodegas (Dios Baco, Diez Mérito, Xeranthia)
   - Sistema de verificación QA automático implementado

---

## 📋 Cambios Recientes (29/08/2026 12:30 UTC)

### ✅ Estandarización i18n completada (Opción B)
- **Schema actualizado**: `docs/schemas/product-card.schema.json` ahora usa patrón simétrico para `do.disclaimer` (8 idiomas al mismo nivel, sin casos especiales para español)
- **Fichas migradas**: Vermouth de Jerez migrado de `disclaimer` (string ES) + `disclaimerTranslations` (objeto) → `disclaimer` (objeto simétrico con 8 idiomas)
- **Regla documentada**: `.opencode/agents/backend-api.md` ahora incluye "Patrón i18n estándar del proyecto" para que todo contenido futuro nazca con este patrón
- **Cream verificado**: Correcto con `disclaimer: null` (tiene DO protegida, no necesita disclaimer)
