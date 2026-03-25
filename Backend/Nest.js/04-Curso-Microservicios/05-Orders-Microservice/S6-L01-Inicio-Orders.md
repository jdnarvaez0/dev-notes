# S6/L01: Inicia Proyecto | Orders Microservice

- **Duración:** 6:33
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=iYDVVeFNrus)

---

## 📋 Resumen

Creación del proyecto base para el microservicio de órdenes.

---

## 🚀 Crear Proyecto

```bash
nest new orders-ms
cd orders-ms
```

---

## 📦 Instalar Dependencias

```bash
# Microservicios
npm install @nestjs/microservices

# Configuración
npm install @nestjs/config joi

# Validación
npm install class-validator class-transformer

# Prisma (posteriormente)
npm install prisma @prisma/client
```

---

## 🔧 Configurar como Microservicio

### `src/main.ts`
```typescript
import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import { envs } from './config/envs';

async function bootstrap() {
  const logger = new Logger('OrdersMicroservice');
  
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.TCP,
      options: {
        port: envs.port,
      },
    },
  );
  
  await app.listen();
  logger.log(`Orders Microservice running on port ${envs.port}`);
}
bootstrap();
```

---

## 📁 Variables de Entorno

### `.env`
```
PORT=3002
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/ordersdb?schema=public"
```

---

## ✅ Checklist

- [x] Crear proyecto orders-ms
- [x] Instalar dependencias
- [x] Configurar como microservicio TCP
- [x] Configurar puerto 3002
- [ ] Continuar con L02: Configuración
