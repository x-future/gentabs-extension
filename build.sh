#!/bin/bash

# GenTabs Extension Build Script
# Creates distribution packages for development and production

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}GenTabs Extension Build Script${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""

# Configuration
EXT_NAME="GenTabs-Extension"
VERSION="1.0.0"
BUILD_DIR="dist"

# Clean previous builds
echo -e "${YELLOW}[1/5] Cleaning previous builds...${NC}"
rm -rf "$BUILD_DIR"
mkdir -p "$BUILD_DIR"

# Copy extension files
echo -e "${YELLOW}[2/5] Copying extension files...${NC}"
cp -r icons "$BUILD_DIR/"
cp manifest.json "$BUILD_DIR/"
cp background.js "$BUILD_DIR/"
cp content.js "$BUILD_DIR/"
cp popup.html "$BUILD_DIR/"
cp popup.js "$BUILD_DIR/"
cp config.js "$BUILD_DIR/"

# Create production build
echo -e "${YELLOW}[3/5] Creating production package...${NC}"
cd "$BUILD_DIR"
zip -r "${EXT_NAME}-v${VERSION}-production.zip" . -x "*.DS_Store"
cd ..

# Create development build
echo -e "${YELLOW}[4/5] Creating development package...${NC}"
cd "$BUILD_DIR"
zip -r "${EXT_NAME}-v${VERSION}-development.zip" . -x "*.DS_Store"
cd ..

# Summary
echo ""
echo -e "${GREEN}[5/5] Build completed!${NC}"
echo ""
echo -e "${GREEN}Packages created:${NC}"
echo "  - dist/${EXT_NAME}-v${VERSION}-production.zip (for https://gentabs.pro)"
echo "  - dist/${EXT_NAME}-v${VERSION}-development.zip (for localhost)"
echo ""
echo -e "${YELLOW}Next steps:${NC}"
echo "1. Load dist/ folder in Chrome for testing (chrome://extensions/)"
echo "2. Upload ZIP to Chrome Web Store for production"
echo ""
echo -e "${GREEN}========================================${NC}"
