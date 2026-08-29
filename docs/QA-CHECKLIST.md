# QA Checklist - DO Jerez App

Este documento define los procesos de verificación de calidad obligatorios para el proyecto DO Jerez App.

---

## 🚨 REGLA CRÍTICA: Verificación de Completitud de Traducciones

**NINGUNA ficha de producto puede marcarse como "completada" sin ejecutar la verificación automática de traducciones.**

### Contexto

Se detectaron casos donde fichas fueron marcadas como completadas cuando solo tenían 5 de 8 idiomas. Para prevenir esto, se implementó un sistema de verificación automática obligatorio.

### Idiomas Requeridos

Todas las fichas de producto deben tener contenido completo en **8 idiomas**:

1. **es** - Español
2. **en** - Inglés
3. **fr** - Francés
4. **de** - Alemán
5. **pt** - Portugués
6. **it** - Italiano
7. **zh** - Chino
8. **ja** - Japonés

---

## Proceso de Verificación Obligatorio

### 1. Script de Verificación

**Ubicación**: `scripts/verify-i18n-completeness.sh`

**Uso**:
```bash
./scripts/verify-i18n-completeness.sh <ruta-archivo.json>
```

**Ejemplo**:
```bash
./scripts/verify-i18n-completeness.sh docs/data/products/sherry/cream.json
```

### 2. Qué Verifica el Script

El script realiza dos verificaciones:

#### A. Verificación de Idiomas
- Cuenta cuántos idiomas están presentes en el archivo
- Valida que los 8 idiomas requeridos estén presentes
- Reporta qué idiomas faltan si no están completos

#### B. Verificación de Conteo de Palabras
- Cuenta el total de palabras en el archivo JSON
- Valida que esté dentro del rango esperado:
  - **Productos de Jerez**: 2,800 - 4,700 palabras
  - **Vermouth**: ~4,700 palabras (incluye disclaimer multiidioma)
  - **Fichas de bodega**: (rango por definir)

### 3. Interpretación de Resultados

#### ✅ Ficha Completa (Exit Code 0)

```
✓ Verificando: cream.json
✓ Idiomas: 8/8 completos (es, en, fr, de, pt, it, zh, ja)
✓ Palabras: 2,892 (rango esperado: 2,800-4,700)
✓ FICHA COMPLETA
```

**Acción**: La ficha puede marcarse como completada.

#### ❌ Ficha Incompleta (Exit Code 1)

```
✗ Verificando: cream.json
✗ Idiomas: 5/8 (faltan: pt, it, zh)
✗ Palabras: 1,943 (esperado: 2,800-4,700)
✗ FICHA INCOMPLETA
```

**Acción**: 
1. **NO** marcar la ficha como completada
2. Reportar al subagente de traducción (@localizacion-i18n) qué idiomas faltan
3. Esperar a que se completen las traducciones
4. Volver a ejecutar la verificación

---

## Excepciones Conocidas

### Vermouth: Conteo 2 por Idioma

El archivo `vermouth-jerez.json` tiene conteo 2 para cada idioma:

```
Presentes: es (2) en (2) fr (2) de (2) pt (2) it (2) zh (2) ja (2)
```

**Razón**: El vermouth tiene dos campos multiidioma:
- `i18n` - Contenido principal del producto
- `do.disclaimer` - Disclaimer sobre la ausencia de DO

**Esto es correcto y esperado.**

### Conteo de Palabras Superior al Rango

Si una ficha tiene más de 4,700 palabras, el script lo acepta con una nota:

```
✓ Palabras: 4,681 (por encima del rango, puede ser correcto)
ℹ Nota: Algunos productos tienen contenido adicional (ej: disclaimers)
```

**Razón**: Algunos productos pueden tener contenido adicional legítimo (disclaimers, notas especiales, etc.).

---

## Responsabilidades

### @qa-testing (Responsable de Calidad)

**DEBE**:
- ✅ Ejecutar `verify-i18n-completeness.sh` antes de confirmar que una ficha está completa
- ✅ Reportar claramente qué idiomas faltan si la verificación falla
- ✅ Bloquear el marcado de la ficha como completada hasta que los 8 idiomas estén presentes
- ✅ Documentar cualquier excepción o caso especial

**NO DEBE**:
- ❌ Confiar solo en el reporte de éxito del subagente de traducción
- ❌ Marcar una ficha como completada sin ejecutar la verificación
- ❌ Asumir que una ficha está completa porque "se ve bien"

### @orquestador (Coordinador del Proyecto)

**DEBE**:
- ✅ Esperar la confirmación de @qa-testing antes de marcar cualquier ficha como completada
- ✅ Respetar el bloqueo de QA si la verificación falla
- ✅ Coordinar con @localizacion-i18n para completar traducciones faltantes

**NO DEBE**:
- ❌ Marcar fichas como completadas sin la aprobación de @qa-testing
- ❌ Saltarse el proceso de verificación por urgencia o presión de tiempo

### @localizacion-i18n (Responsable de Traducciones)

**DEBE**:
- ✅ Asegurar que todas las traducciones se completen antes de reportar éxito
- ✅ Verificar que los 8 idiomas estén presentes en el archivo JSON
- ✅ Corregir traducciones faltantes cuando @qa-testing las reporte

---

## Flujo de Trabajo Completo

```mermaid
graph TD
    A[Ficha de producto creada/actualizada] --> B[@localizacion-i18n: Traduce a 8 idiomas]
    B --> C[@localizacion-i18n: Reporta éxito]
    C --> D[@qa-testing: Ejecuta verify-i18n-completeness.sh]
    D --> E{¿Verificación OK?}
    E -->|SÍ: 8 idiomas + conteo correcto| F[@qa-testing: Confirma ficha completa]
    E -->|NO: Faltan idiomas o conteo bajo| G[@qa-testing: Reporta idiomas faltantes]
    F --> H[@orquestador: Marca ficha como completada]
    G --> I[@localizacion-i18n: Completa traducciones faltantes]
    I --> D
```

---

## Referencias de Fichas Completas Verificadas

Estas fichas han pasado la verificación y sirven como referencia:

| Producto | Idiomas | Palabras | Estado |
|----------|---------|----------|--------|
| Fino | 8/8 | 2,882 | ✅ Completa |
| Manzanilla | 8/8 | 2,927 | ✅ Completa |
| Amontillado | 8/8 | 3,128 | ✅ Completa |
| Oloroso | 8/8 | 3,149 | ✅ Completa |
| Palo Cortado | 8/8 | 3,185 | ✅ Completa |
| Pedro Ximénez | 8/8 | 3,200 | ✅ Completa |
| Cream | 8/8 | 2,892 | ✅ Completa |
| Vermouth | 8/8 (×2) | 4,681 | ✅ Completa |

---

## Comandos Útiles

### Verificar una ficha específica
```bash
./scripts/verify-i18n-completeness.sh docs/data/products/sherry/fino.json
```

### Verificar todas las fichas de sherry
```bash
for file in docs/data/products/sherry/*.json; do
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    ./scripts/verify-i18n-completeness.sh "$file"
    echo ""
done
```

### Verificar todas las fichas de productos (recomendado)
```bash
# Modo resumen (solo muestra qué fichas pasan/fallan)
./scripts/verify-all-products.sh --summary

# Modo detallado (muestra output completo de cada ficha)
./scripts/verify-all-products.sh
```

### Verificar todas las fichas de productos (manual)
```bash
find docs/data/products -name "*.json" -type f | while read file; do
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    ./scripts/verify-i18n-completeness.sh "$file"
    echo ""
done
```

### Verificar manualmente idiomas presentes
```bash
grep -o '"es"\|"en"\|"fr"\|"de"\|"pt"\|"it"\|"zh"\|"ja"' <archivo>.json | sort | uniq -c
```

### Verificar manualmente conteo de palabras
```bash
wc -w < <archivo>.json
```

---

## Historial de Cambios

| Fecha | Cambio | Razón |
|-------|--------|-------|
| 2026-08-29 | Creación del documento y script de verificación | Se detectó que Cream fue marcada como completada con solo 5/8 idiomas |
| 2026-08-29 | Verificación de las 8 fichas completadas | Todas las fichas pasan la verificación ✅ |

---

## Contacto

Para dudas o problemas con el proceso de verificación:
- **Responsable**: @qa-testing
- **Escalación**: @orquestador
- **Soporte técnico**: @mobile-react-native (para problemas con el script)
