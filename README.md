# 🚀 Lucho Servicios - Landing Page

Landing page de alta conversión para servicios de automatización de procesos y desarrollo de software en Santa Cruz de la Sierra, Bolivia.

## 📋 Requisitos Previos

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) instalado
- [VS Code](https://code.visualstudio.com/) instalado
- Extensión [Dev Containers](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers) en VS Code
- WSL2 configurado (para Windows)

## 🛠️ Configuración Inicial

### Opción 1: Usando Dev Container (Recomendado)

1. **Clona o copia el proyecto en WSL:**
   ```bash
   # En tu terminal WSL
   cd ~
   mkdir -p proyectos
   cd proyectos
   mkdir lucho-servicios
   cd lucho-servicios
   # Copia los archivos del proyecto aquí
   ```

2. **Abre en VS Code desde WSL:**
   ```bash
   code .
   ```

3. **Abre en Dev Container:**
   - Presiona `Ctrl + Shift + P`
   - Escribe: `Dev Containers: Reopen in Container`
   - Selecciona la opción
   - Espera a que se construya el contenedor (~2-3 min primera vez)

4. **El servidor se inicia automáticamente:**
   - Abre http://localhost:5173 en tu navegador

### Opción 2: Sin Dev Container (Local)

```bash
# Instalar dependencias
npm install

# Modo desarrollo
npm run dev

# Construir para producción
npm run build

# Vista previa de producción
npm run preview
```

## 📁 Estructura del Proyecto

```
lucho-servicios/
├── .devcontainer/          # Configuración Dev Container
│   ├── devcontainer.json
│   ├── docker-compose.yml
│   └── Dockerfile
├── .vscode/                # Configuración VS Code
│   ├── settings.json
│   └── extensions.json
├── public/                 # Archivos estáticos
├── src/
│   ├── App.tsx            # Componente principal (Landing Page)
│   ├── main.tsx           # Punto de entrada
│   └── index.css          # Estilos globales + Tailwind
├── index.html             # HTML principal
├── package.json           # Dependencias
├── tailwind.config.js     # Configuración Tailwind
├── vite.config.ts         # Configuración Vite
└── README.md              # Este archivo
```

## 🎨 Personalización

### Cambiar colores
Edita `tailwind.config.js` para modificar la paleta de colores.

### Cambiar contenido
El contenido principal está en `src/App.tsx`. Modifica textos, testimonios, servicios, etc.

### Cambiar WhatsApp
Busca y reemplaza el número `59172698986` en `src/App.tsx`.

## 📱 WhatsApp

El botón flotante de WhatsApp usa el siguiente formato de enlace:
```
https://wa.me/59172698986?text=Hola%20quiero%20automatizar%20mi%20negocio
```

## 🚀 Despliegue

### Build de producción
```bash
npm run build
```

Los archivos listos para producción estarán en la carpeta `dist/`.

### Opciones de hosting gratuito:
- [Vercel](https://vercel.com) - Solo arrastra la carpeta `dist`
- [Netlify](https://netlify.com) - Conecta tu repositorio
- [GitHub Pages](https://pages.github.com)
- [Cloudflare Pages](https://pages.cloudflare.com)

## 📞 Contacto

- **WhatsApp:** +591 72698986
- **Ubicación:** Santa Cruz de la Sierra, Bolivia

---

Desarrollado con ❤️ para Lucho Servicios
