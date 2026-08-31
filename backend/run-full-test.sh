#!/bin/bash

echo "🚀 Iniciando pruebas completas del backend..."
echo ""

# Colores
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 1. Verificar que las dependencias estén instaladas
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}📦 Instalando dependencias...${NC}"
    npm install
fi

# 2. Verificar que el .env existe
if [ ! -f ".env" ]; then
    echo -e "${RED}❌ Error: No se encontró el archivo .env${NC}"
    echo "Copia .env.example a .env y configura ANTHROPIC_API_KEY"
    exit 1
fi

# 3. Iniciar el servidor en background
echo -e "${GREEN}🔌 Iniciando servidor...${NC}"
npm run dev > server.log 2>&1 &
SERVER_PID=$!

# Esperar a que el servidor esté listo
echo "⏳ Esperando a que el servidor esté listo..."
sleep 5

# Verificar que el servidor está corriendo
if ! curl -s http://localhost:3000/health > /dev/null; then
    echo -e "${RED}❌ Error: El servidor no arrancó correctamente${NC}"
    echo "Revisa server.log para más detalles"
    kill $SERVER_PID 2>/dev/null
    exit 1
fi

echo -e "${GREEN}✅ Servidor corriendo en http://localhost:3000${NC}"
echo ""

# 4. Ejecutar las 23 preguntas de prueba
echo -e "${GREEN}🧪 Ejecutando banco de 23 preguntas...${NC}"
echo ""

npm run test:23

TEST_EXIT_CODE=$?

# 5. Detener el servidor
echo ""
echo -e "${YELLOW}🛑 Deteniendo servidor...${NC}"
kill $SERVER_PID 2>/dev/null
wait $SERVER_PID 2>/dev/null

# 6. Mostrar resultado final
echo ""
echo "=================================="
if [ $TEST_EXIT_CODE -eq 0 ]; then
    echo -e "${GREEN}✅ PRUEBAS COMPLETADAS${NC}"
else
    echo -e "${RED}❌ PRUEBAS FALLIDAS${NC}"
fi
echo "=================================="
echo ""
echo "📄 Revisa el reporte en: docs/qa/ASISTENTE-QA-REPORT.md"
echo "📋 Log del servidor en: server.log"
echo ""

exit $TEST_EXIT_CODE
