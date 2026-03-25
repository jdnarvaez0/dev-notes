# S4/L13: Transformar a Microservicio con TCP

- **Duración:** 7:29
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=-UW1Zz0NCak)

---

## 📋 Resumen

Conversión de la aplicación a microservicio usando transporte TCP.

---

## 🔧 main.ts - Configuración TCP

```typescript
import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import { envs } from './config/envs';

async function bootstrap() {
  const logger = new Logger('ProductsMicroservice');
  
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
  logger.log(`Products Microservice running on port ${envs.port}`);
}
bootstrap();
```

---

## 🎯 Message Patterns

Los controladores ahora usan `@MessagePattern`:

```typescript
@MessagePattern({ cmd: 'create' })           // Crear
@MessagePattern({ cmd: 'find_all' })         // Listar
@MessagePattern({ cmd: 'find_one' })         // Buscar
@MessagePattern({ cmd: 'update' })           // Actualizar
@MessagePattern({ cmd: 'delete' })           // Eliminar
@MessagePattern({ cmd: 'soft_delete' })      // Soft delete
```

---

## 📦 Variables de Entorno Actualizadas

```
PORT=3001
DATABASE_URL="file:./dev.db"
```

---

## ✅ Verificación

```bash
# Iniciar microservicio
npm run start:dev

# Debería ver:
# [Nest] [ProductsMicroservice] Products Microservice running on port 3001
```

---

## ✅ Checklist

- [x] Configurar main.ts como microservicio
- [x] Usar transporte TCP
- [x] Implementar Message Patterns
- [x] Verificar funcionamiento
- [ ] Continuar con L15: GitHub Organization
