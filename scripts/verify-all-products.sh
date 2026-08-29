#!/bin/bash

# Script para verificar todas las fichas de productos
# Ejecuta verify-i18n-completeness.sh en todos los archivos JSON de productos
#
# Uso: ./scripts/verify-all-products.sh [--summary]
#
# Opciones:
#   --summary    Muestra solo un resumen al final (sin output detallado)

set -euo pipefail

# Colores
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
VERIFY_SCRIPT="$SCRIPT_DIR/verify-i18n-completeness.sh"

# Validar que el script de verificación existe
if [ ! -f "$VERIFY_SCRIPT" ]; then
    echo -e "${RED}✗ Error: No se encuentra el script de verificación${NC}"
    echo "  Esperado en: $VERIFY_SCRIPT"
    exit 2
fi

# Modo summary
SUMMARY_MODE=false
if [ "${1:-}" = "--summary" ]; then
    SUMMARY_MODE=true
fi

# Buscar todos los archivos JSON de productos
PRODUCT_FILES=$(find docs/data/products -name "*.json" -type f | sort)

if [ -z "$PRODUCT_FILES" ]; then
    echo -e "${YELLOW}⚠ No se encontraron archivos JSON de productos${NC}"
    exit 0
fi

# Contadores
TOTAL=0
PASSED=0
FAILED=0

# Arrays para almacenar resultados
declare -a PASSED_FILES
declare -a FAILED_FILES

echo -e "${BLUE}═══════════════════════════════════════════════════════════════════════════════${NC}"
echo -e "${BLUE}  VERIFICACIÓN DE TODAS LAS FICHAS DE PRODUCTOS${NC}"
echo -e "${BLUE}═══════════════════════════════════════════════════════════════════════════════${NC}"
echo ""

# Procesar cada archivo
while IFS= read -r file; do
    TOTAL=$((TOTAL + 1))
    
    if [ "$SUMMARY_MODE" = false ]; then
        echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    fi
    
    # Ejecutar verificación
    if [ "$SUMMARY_MODE" = true ]; then
        # En modo summary, capturar output y solo mostrar resultado
        if "$VERIFY_SCRIPT" "$file" > /dev/null 2>&1; then
            PASSED=$((PASSED + 1))
            PASSED_FILES+=("$file")
            echo -e "${GREEN}✓${NC} $(basename "$file")"
        else
            FAILED=$((FAILED + 1))
            FAILED_FILES+=("$file")
            echo -e "${RED}✗${NC} $(basename "$file")"
        fi
    else
        # Modo normal, mostrar output completo
        if "$VERIFY_SCRIPT" "$file"; then
            PASSED=$((PASSED + 1))
            PASSED_FILES+=("$file")
        else
            FAILED=$((FAILED + 1))
            FAILED_FILES+=("$file")
        fi
        echo ""
    fi
done <<< "$PRODUCT_FILES"

# Resumen final
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${BLUE}  RESUMEN${NC}"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""
echo "Total de fichas verificadas: $TOTAL"
echo -e "${GREEN}Fichas completas: $PASSED${NC}"
echo -e "${RED}Fichas incompletas: $FAILED${NC}"
echo ""

if [ $FAILED -gt 0 ]; then
    echo -e "${RED}Fichas que requieren atención:${NC}"
    for file in "${FAILED_FILES[@]}"; do
        echo -e "  ${RED}✗${NC} $file"
    done
    echo ""
    echo -e "${YELLOW}Ejecuta el script de verificación individual para ver detalles:${NC}"
    echo "  ./scripts/verify-i18n-completeness.sh <archivo>"
    echo ""
    exit 1
else
    echo -e "${GREEN}🎉 ¡Todas las fichas están completas!${NC}"
    echo ""
    exit 0
fi
