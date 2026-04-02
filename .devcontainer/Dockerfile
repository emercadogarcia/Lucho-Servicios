FROM mcr.microsoft.com/devcontainers/typescript-node:20

# Instalar herramientas adicionales
RUN apt-get update && apt-get install -y \
    git \
    curl \
    && rm -rf /var/lib/apt/lists/*

# Configurar npm para mejor rendimiento
RUN npm config set fund false \
    && npm config set audit false

# Usuario no-root para seguridad
USER node

WORKDIR /workspace
