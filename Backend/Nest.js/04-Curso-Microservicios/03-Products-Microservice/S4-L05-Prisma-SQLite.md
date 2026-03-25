# S4/L05: Prisma | SQLite

- **Duración:** 9:37
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=JjYQGmWm3Ls)

---

## 📋 Resumen

Configuración de Prisma ORM con SQLite para persistencia de datos.

---

## 📦 Instalación de Prisma

```bash
# Instalar Prisma CLI
npm install prisma --save-dev

# Instalar cliente
npm install @prisma/client

# Inicializar Prisma
npx prisma init
```

---

## 🗄️ Configuración de SQLite

### `prisma/schema.prisma`
```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}

model Product {
  id          String   @id @default(uuid())
  name        String
  price       Float
  available   Boolean  @default(true)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  availableAt DateTime?
}
```

---

## 🔄 Migraciones

```bash
# Crear migración
npx prisma migrate dev --name init

# Generar cliente
npx prisma generate
```

---

## 📁 PrismaService

### `src/common/prisma.service.ts`
```typescript
import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  async onModuleInit() {
    await this.$connect();
  }
}
```

---

## 📝 Notas

- SQLite es ideal para desarrollo y testing
- `@updatedAt` actualiza automáticamente
- `@default(uuid())` genera IDs automáticos
- Prisma Client es type-safe

---

## ✅ Checklist

- [x] Instalar Prisma
- [x] Configurar schema.prisma
- [x] Ejecutar migraciones
- [x] Crear PrismaService
- [ ] Continuar con L06: Insertar y comprobar BD
