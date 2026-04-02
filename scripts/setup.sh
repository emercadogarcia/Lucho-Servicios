#!/bin/bash

# =====================================================
# Script de configuración - Lucho Servicios Landing
# =====================================================

set -e

echo "🚀 Configurando proyecto Lucho Servicios..."
echo ""

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Verificar Node.js
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    echo -e "${GREEN}✓ Node.js instalado:${NC} $NODE_VERSION"
else
    echo -e "${RED}✗ Node.js no encontrado${NC}"
    echo "  Instala Node.js 18+ desde: https://nodejs.org"
    exit 1
fi

# Verificar npm
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm -v)
    echo -e "${GREEN}✓ npm instalado:${NC} $NPM_VERSION"
else
    echo -e "${RED}✗ npm no encontrado${NC}"
    exit 1
fi

echo ""
echo -e "${BLUE}📦 Instalando dependencias...${NC}"
npm install

echo ""
echo -e "${GREEN}✅ Configuración completada!${NC}"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo -e "${YELLOW}Para iniciar el servidor de desarrollo:${NC}"
echo "  npm run dev"
echo ""
echo -e "${YELLOW}Para construir para producción:${NC}"
echo "  npm run build"
echo ""
echo -e "${YELLOW}Para previsualizar build de producción:${NC}"
echo "  npm run preview"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo -e "${GREEN}🌐 El sitio estará disponible en:${NC}"
echo "  http://localhost:5173"
echo ""
