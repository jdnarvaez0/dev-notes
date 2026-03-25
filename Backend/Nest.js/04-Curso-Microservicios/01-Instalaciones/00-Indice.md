# 01. Instalaciones Recomendadas

## 🎬 Video 2: Instalaciones Recomendadas

- **Duración:** 9:43
- **URL:** [Ver en YouTube](https://www.youtube.com/watch?v=mHMsgruP898)

---

## 📋 Resumen

Configuración del entorno de desarrollo necesario para seguir el curso.

---

## 🛠️ Herramientas Necesarias

### 1. Node.js
```bash
# Verificar instalación
node --version
npm --version

# Versión recomendada: 18.x o superior
```

### 2. NestJS CLI
```bash
# Instalar globalmente
npm i -g @nestjs/cli

# Verificar instalación
nest --version
```

### 3. Docker y Docker Compose
- Docker Desktop para Windows/Mac
- Docker Engine para Linux

```bash
# Verificar instalación
docker --version
docker-compose --version
```

### 4. Postman o Insomnia
- Para probar los endpoints
- Alternativa: Thunder Client (VS Code extension)

### 5. Git
```bash
git --version
```

---

## ⚙️ Extensiones VS Code Recomendadas

| Extensión | Descripción |
|-----------|-------------|
| **ESLint** | Linting para TypeScript |
| **Prettier** | Formateo de código |
| **NestJS Snippets** | Snippets específicos |
| **Thunder Client** | Cliente HTTP ligero |
| **Prisma** | Soporte para Prisma ORM |
| **Docker** | Gestión de contenedores |

---

## 📝 Verificación del Entorno

Script de verificación:

```bash
#!/bin/bash
echo "Verificando entorno..."
echo "Node: $(node --version)"
echo "NPM: $(npm --version)"
echo "NestJS: $(nest --version)"
echo "Docker: $(docker --version)"
echo "Git: $(git --version)"
```

---

## ✅ Checklist de Instalación

- [ ] Node.js (v18+)
- [ ] NestJS CLI
- [ ] Docker Desktop
- [ ] Postman/Insomnia
- [ ] Git
- [ ] VS Code con extensiones

---

## 🚀 Siguiente Paso

→ [[02-Introduccion-Microservicios/00-Indice|Ir a Sección 2: Introducción a Microservicios]]
