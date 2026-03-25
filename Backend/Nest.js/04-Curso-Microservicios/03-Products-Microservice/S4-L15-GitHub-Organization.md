# S4/L15: GitHub Organization | Repositorios

- **Duración:** 8:44
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=F255Dum5Gn8)

---

## 📋 Resumen

Organización del código en GitHub usando organizaciones y múltiples repositorios.

---

## 🏗️ Estructura GitHub

```
Organization: nombre-empresa
├── products-ms/          ← Este proyecto
├── orders-ms/            ← Próximo microservicio
├── client-gateway/       ← API Gateway
└── .github/              ← Workflows compartidos
```

---

## 📋 Pasos para Crear

### 1. Crear Organización
1. GitHub → New Organization
2. Seleccionar plan (Free)
3. Nombre: `mi-empresa-dev`

### 2. Crear Repositorio
```bash
# En local
git init
git add .
git commit -m "Initial commit"

# Conectar con GitHub
git remote add origin https://github.com/mi-empresa-dev/products-ms.git
git push -u origin main
```

---

## 🔧 .gitignore Importante

```gitignore
# Dependencies
node_modules/

# Environment
.env
.env.*

# Database
*.db
*.db-journal
prisma/migrations/migration_lock.toml

# Build
dist/
build/

# IDE
.vscode/
.idea/

# Logs
*.log
```

---

## 📝 README del Proyecto

```markdown
# Products Microservice

Microservicio de productos para el sistema de e-commerce.

## Tech Stack
- NestJS
- Prisma ORM
- SQLite
- TCP Transport

## Instalación
npm install

## Variables de Entorno
PORT=3001
DATABASE_URL="file:./dev.db"

## Ejecución
npm run start:dev
```

---

## ✅ Checklist

- [x] Crear organización en GitHub
- [x] Subir código del products-ms
- [x] Configurar .gitignore
- [x] Crear README
- [ ] Continuar a Sección 5: Client Gateway
