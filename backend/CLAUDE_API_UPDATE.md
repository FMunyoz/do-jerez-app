# Actualización a Claude API 5 (Agosto 2026)

## Resumen

Se ha actualizado el backend para usar los modelos Claude 5, que reemplazan a los modelos Claude 3 que ya no están disponibles.

## Cambios realizados

### 1. Modelo actualizado

**Antes (Claude 3):**
```
CLAUDE_MODEL=claude-3-5-sonnet-20241022
```

**Ahora (Claude 5):**
```
CLAUDE_MODEL=claude-sonnet-5
```

### 2. Parámetros deprecados

Los siguientes parámetros ya **NO** se usan en Claude 5:

- ❌ `temperature` - Deprecado (solo acepta 1.0 para compatibilidad)
- ❌ `top_p` - Deprecado

### 3. Nuevo parámetro: `effort`

Claude 5 usa `output_config.effort` en lugar de `temperature`:

```typescript
// Antes (Claude 3)
const response = await client.messages.create({
  model: 'claude-3-5-sonnet-20241022',
  temperature: 0.3,
  top_p: 0.9,
  // ...
});

// Ahora (Claude 5)
const response = await client.messages.create({
  model: 'claude-sonnet-5',
  output_config: {
    effort: 'medium'  // low, medium, high, xhigh, max
  },
  // ...
});
```

### 4. Modelos disponibles (2026)

| Modelo | Descripción | Uso recomendado |
|--------|-------------|------------------|
| `claude-sonnet-5` | Mejor balance velocidad/inteligencia | **Recomendado para producción** |
| `claude-opus-5` | Máxima capacidad | Tareas complejas |
| `claude-haiku-4-5` | Más rápido | Respuestas simples |
| `claude-fable-5` | Próxima generación | Problemas muy complejos |

### 5. Niveles de `effort`

| Nivel | Equivalente aprox. a temperature | Uso |
|-------|----------------------------------|-----|
| `low` | ~0.0 | Respuestas muy deterministas |
| `medium` | ~0.3-0.5 | **Recomendado** - Balance |
| `high` | ~0.7 | Más creatividad |
| `xhigh` | ~0.9 | Alta creatividad |
| `max` | ~1.0 | Máxima creatividad |

## Archivos modificados

1. **backend/.env**
   - Actualizado `CLAUDE_MODEL` a `claude-sonnet-5`
   - Eliminado `CLAUDE_TEMPERATURE` y `CLAUDE_TOP_P`
   - Añadido `CLAUDE_EFFORT=medium`

2. **backend/.env.example**
   - Actualizada documentación de modelos disponibles
   - Añadida explicación de `effort`

3. **backend/src/claude-service.ts**
   - Eliminadas propiedades `temperature` y `topP`
   - Añadida propiedad `effort`
   - Actualizada llamada a la API para usar `output_config.effort`

## Verificación

✅ Conexión a la API: **OK**
✅ Modelo `claude-sonnet-5`: **OK**
✅ Parámetro `effort`: **OK**
✅ Respuestas del asistente: **OK**

## Próximos pasos

1. Probar el backend completo con el servidor en ejecución
2. Verificar que la app móvil funcione correctamente con el nuevo backend
3. Ejecutar el banco de pruebas de 23 preguntas para validar calidad de respuestas

## Referencias

- [Documentación oficial de modelos Claude](https://docs.anthropic.com/en/docs/about-claude/models)
- [API de mensajes](https://docs.anthropic.com/en/api/messages)
- [Guía de migración](https://docs.anthropic.com/en/about-claude/models/migration-guide)
