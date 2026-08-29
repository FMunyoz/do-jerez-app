# Scripts de Verificación de Calidad

Este directorio contiene scripts para verificar la completitud y calidad de las fichas de productos.

## Scripts Disponibles

### 1. `verify-i18n-completeness.sh`

Verifica que un archivo JSON de producto tenga los 8 idiomas completos y un conteo de palabras dentro del rango esperado.

**Uso**:
```bash
./scripts/verify-i18n-completeness.sh <ruta-archivo.json>
```

**Ejemplo**:
```bash
./scripts/verify-i18n-completeness.sh docs/data/products/sherry/fino.json
```

**Verifica**:
- ✅ Presencia de 8 idiomas: es, en, fr, de, pt, it, zh, ja
- ✅ Conteo de palabras entre 2,800 y 4,700 (para productos)

**Exit Codes**:
- `0` - Ficha completa (todos los requisitos cumplidos)
- `1` - Ficha incompleta (faltan idiomas o conteo incorrecto)
- `2` - Error de uso (archivo no existe, etc.)

**Output**:
- Usa colores para facilitar la interpretación
- Muestra qué idiomas están presentes y cuáles faltan
- Indica el conteo de palabras y si está dentro del rango
- Proporciona acciones requeridas si la ficha está incompleta

---

### 2. `verify-all-products.sh`

Verifica todas las fichas de productos automáticamente.

**Uso**:
```bash
# Modo resumen (recomendado para auditorías rápidas)
./scripts/verify-all-products.sh --summary

# Modo detallado (muestra output completo de cada ficha)
./scripts/verify-all-products.sh
```

**Verifica**:
- ✅ Todas las fichas en `docs/data/products/`
- ✅ Genera un resumen con contadores
- ✅ Lista las fichas que requieren atención

**Exit Codes**:
- `0` - Todas las fichas están completas
- `1` - Hay fichas incompletas
- `2` - Error (script de verificación no encontrado)

**Output (modo resumen)**:
```
✓ fino.json
✓ manzanilla.json
✗ medium.json
...
Total de fichas verificadas: 16
Fichas completas: 8
Fichas incompletas: 8
```

---

## Casos de Uso

### Verificar una ficha antes de marcarla como completada
```bash
./scripts/verify-i18n-completeness.sh docs/data/products/sherry/cream.json
```

### Auditoría rápida de todas las fichas
```bash
./scripts/verify-all-products.sh --summary
```

### Verificar todas las fichas de sherry
```bash
for file in docs/data/products/sherry/*.json; do
    ./scripts/verify-i18n-completeness.sh "$file"
done
```

### Integración en CI/CD
```bash
# Fallar el build si hay fichas incompletas
./scripts/verify-all-products.sh --summary || exit 1
```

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

---

## Requisitos

- **Bash**: 4.0 o superior
- **grep**: Para búsqueda de patrones
- **wc**: Para conteo de palabras
- **find**: Para búsqueda de archivos (solo `verify-all-products.sh`)

---

## Documentación Completa

Para más información sobre el proceso de verificación, responsabilidades y flujo de trabajo, consulta:

📖 **[docs/QA-CHECKLIST.md](../docs/QA-CHECKLIST.md)**

---

## Mantenimiento

### Actualizar Rangos de Palabras

Si necesitas ajustar los rangos de palabras esperados, edita las variables en `verify-i18n-completeness.sh`:

```bash
MIN_WORDS=2800
MAX_WORDS=4700
```

### Añadir Nuevos Idiomas

Si se añaden nuevos idiomas al proyecto, actualiza el array en `verify-i18n-completeness.sh`:

```bash
REQUIRED_LANGS=("es" "en" "fr" "de" "pt" "it" "zh" "ja" "nuevo-idioma")
REQUIRED_COUNT=9  # Actualizar el conteo
```

---

## Soporte

Para dudas o problemas con los scripts:
- **Responsable**: @qa-testing
- **Escalación**: @orquestador
- **Soporte técnico**: @mobile-react-native

---

**Última actualización**: 2026-08-29
