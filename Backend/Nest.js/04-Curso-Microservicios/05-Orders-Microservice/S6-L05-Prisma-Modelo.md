# S6/L05: Prisma | Modelo y Conexión

- **Duración:** 9:18
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=cNn8mvticdw)

---

## 📋 Resumen

Configuración de Prisma con PostgreSQL y modelado de datos.

---

## 📦 Instalar Prisma

```bash
# Prisma CLI
npm install prisma --save-dev

# Cliente
npm install @prisma/client

# Inicializar
npx prisma init
```

---

## 🗄️ Schema Prisma

### `prisma/schema.prisma`
```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

enum OrderStatus {
  PENDING
  DELIVERED
  CANCELLED
}

model Order {
  id          String      @id @default(uuid())
  totalAmount Float
  totalItems  Int
  status      OrderStatus @default(PENDING)
  paid        Boolean     @default(false)
  paidAt      DateTime?
  createdAt   DateTime    @default(now())
  updatedAt   DateTime    @updatedAt

  orderItems OrderItem[]

  @@map("orders")
}

model OrderItem {
  id        String   @id @default(uuid())
  productId String
  quantity  Int
  price     Float
  orderId   String
  order     Order    @relation(fields: [orderId], references: [id])

  @@map("order_items")
}
```

---

## 🔄 Migraciones

```bash
# Crear migración
npx prisma migrate dev --name init_orders

# Generar cliente
npx prisma generate
```

---

## 🔌 PrismaService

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

## ✅ Checklist

- [x] Instalar Prisma
- [x] Definir modelos Order y OrderItem
- [x] Ejecutar migraciones
- [x] Crear PrismaService
- [ ] Continuar con L06: Crear Orden
