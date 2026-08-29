#!/bin/bash

# Script de verificación de completitud de traducciones i18n
# Verifica que un archivo JSON de producto tenga los 8 idiomas completos
# y un conteo de palabras dentro del rango esperado.
#
# Uso: ./scripts/verify-i18n-completeness.sh <ruta-archivo.json>
#
# Exit codes:
#   0 - Ficha completa (8 idiomas + conteo de palabras correcto)
#   1 - Ficha incompleta (faltan idiomas o conteo sospechoso)
#   2 - Error de uso (archivo no existe, etc.)

set -euo pipefail

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Idiomas requeridos
REQUIRED_LANGS=("es" "en" "fr" "de" "pt" "it" "zh" "ja")
REQUIRED_COUNT=8

# Rangos de palabras esperados
MIN_WORDS=2800
MAX_WORDS=4700

# Función de ayuda
usage() {
    echo "Uso: $0 <ruta-archivo.json>"
    echo ""
    echo "Verifica que un archivo JSON de producto tenga:"
    echo "  - Los 8 idiomas completos: es, en, fr, de, pt, it, zh, ja"
    echo "  - Conteo de palabras entre $MIN_WORDS y $MAX_WORDS"
    echo ""
    echo "Exit codes:"
    echo "  0 - Ficha completa"
    echo "  1 - Ficha incompleta"
    echo "  2 - Error de uso"
    exit 2
}

# Validar argumentos
if [ $# -ne 1 ]; then
    echo -e "${RED}✗ Error: Se requiere exactamente un argumento${NC}"
    usage
fi

FILE_PATH="$1"

# Validar que el archivo existe
if [ ! -f "$FILE_PATH" ]; then
    echo -e "${RED}✗ Error: El archivo no existe: $FILE_PATH${NC}"
    exit 2
fi

# Validar que es un archivo JSON
if [[ ! "$FILE_PATH" =~ \.json$ ]]; then
    echo -e "${YELLOW}⚠ Advertencia: El archivo no tiene extensión .json${NC}"
fi

# Extraer nombre del archivo para el reporte
FILE_NAME=$(basename "$FILE_PATH")

echo -e "${YELLOW}Verificando: $FILE_NAME${NC}"
echo ""

# 1. VERIFICACIÓN DE IDIOMAS
echo "1. Verificación de idiomas..."

# Extraer idiomas presentes y contar ocurrencias
LANG_COUNTS=$(grep -o '"es"\|"en"\|"fr"\|"de"\|"pt"\|"it"\|"zh"\|"ja"' "$FILE_PATH" | sort | uniq -c | awk '{print $2, $1}' | tr -d '"')

# Crear array asociativo con los conteos
declare -A lang_map
while read -r lang count; do
    lang_map["$lang"]=$count
done <<< "$LANG_COUNTS"

# Verificar cada idioma requerido
MISSING_LANGS=()
PRESENT_LANGS=()

for lang in "${REQUIRED_LANGS[@]}"; do
    if [ -z "${lang_map[$lang]:-}" ] || [ "${lang_map[$lang]}" -lt 1 ]; then
        MISSING_LANGS+=("$lang")
    else
        PRESENT_LANGS+=("$lang (${lang_map[$lang]})")
    fi
done

PRESENT_COUNT=${#PRESENT_LANGS[@]}

if [ ${#MISSING_LANGS[@]} -eq 0 ]; then
    echo -e "${GREEN}✓ Idiomas: $PRESENT_COUNT/$REQUIRED_COUNT completos${NC}"
    echo "  Presentes: ${PRESENT_LANGS[*]}"
    LANGS_OK=true
else
    echo -e "${RED}✗ Idiomas: $PRESENT_COUNT/$REQUIRED_COUNT (faltan: ${MISSING_LANGS[*]})${NC}"
    echo "  Presentes: ${PRESENT_LANGS[*]}"
    LANGS_OK=false
fi

echo ""

# 2. VERIFICACIÓN DE CONTEO DE PALABRAS
echo "2. Verificación de conteo de palabras..."

WORD_COUNT=$(wc -w < "$FILE_PATH")

if [ "$WORD_COUNT" -ge $MIN_WORDS ] && [ "$WORD_COUNT" -le $MAX_WORDS ]; then
    echo -e "${GREEN}✓ Palabras: $WORD_COUNT (rango esperado: $MIN_WORDS-$MAX_WORDS)${NC}"
    WORDS_OK=true
elif [ "$WORD_COUNT" -gt $MAX_WORDS ]; then
    # Más palabras puede ser OK (ej: Vermouth con disclaimer)
    echo -e "${GREEN}✓ Palabras: $WORD_COUNT (por encima del rango, puede ser correcto)${NC}"
    echo -e "${YELLOW}  ℹ Nota: Algunos productos tienen contenido adicional (ej: disclaimers)${NC}"
    WORDS_OK=true
else
    echo -e "${RED}✗ Palabras: $WORD_COUNT (esperado: $MIN_WORDS-$MAX_WORDS)${NC}"
    WORDS_OK=false
fi

echo ""

# 3. RESULTADO FINAL
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

if [ "$LANGS_OK" = true ] && [ "$WORDS_OK" = true ]; then
    echo -e "${GREEN}✓ FICHA COMPLETA${NC}"
    echo ""
    echo "La ficha $FILE_NAME cumple con todos los requisitos:"
    echo "  • 8 idiomas completos"
    echo "  • Conteo de palabras dentro del rango esperado"
    echo ""
    exit 0
else
    echo -e "${RED}✗ FICHA INCOMPLETA${NC}"
    echo ""
    echo "La ficha $FILE_NAME NO cumple con los requisitos:"
    if [ "$LANGS_OK" = false ]; then
        echo -e "  ${RED}• Faltan idiomas: ${MISSING_LANGS[*]}${NC}"
    fi
    if [ "$WORDS_OK" = false ]; then
        echo -e "  ${RED}• Conteo de palabras fuera de rango${NC}"
    fi
    echo ""
    echo "Acciones requeridas:"
    if [ "$LANGS_OK" = false ]; then
        echo "  1. Completar traducciones para: ${MISSING_LANGS[*]}"
    fi
    if [ "$WORDS_OK" = false ]; then
        echo "  2. Verificar que el contenido esté completo (conteo muy bajo)"
    fi
    echo ""
    exit 1
fi
