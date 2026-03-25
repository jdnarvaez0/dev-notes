# S5/L01: Inicio de Proyecto | ClientGateway

- **Duración:** 3:49
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=Pyc8I-0pDV4)

---

## 📋 Resumen

Creación del proyecto Client Gateway usando NestJS.

---

## 🚀 Crear Proyecto

```bash
nest new client-gateway
cd client-gateway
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
```

---

## 🔧 Configuración Inicial

### `src/main.ts`
```typescript
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { envs } from './config/envs';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );
  
  await app.listen(envs.port);
  console.log(`Gateway running on port ${envs.port}`);
}
bootstrap();
```

---

## ✅ Checklist

- [x] Crear proyecto Gateway
- [x] Instalar dependencias
- [x] Configurar validación global
- [ ] Continuar con L02: Rutas y Variables
