# S3/L04: Forma de Crear Aplicaciones en Nest

- **Duración:** 9:39
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=uRbY4VF9wpk)

---

## 📋 Resumen

Explicación de cómo crear aplicaciones NestJS específicamente configuradas para trabajar como microservicios.

---

## 🚀 Crear un Microservicio en NestJS

### 1. Instalación del CLI (si no lo tienes)
```bash
npm i -g @nestjs/cli
```

### 2. Crear Aplicación
```bash
# Crear nuevo proyecto
nest new nombre-proyecto

# Seleccionar package manager (npm/yarn/pnpm)
```

### 3. Instalar Paquete de Microservicios
```bash
npm install @nestjs/microservices
```

### 4. Configuración como Microservicio

#### `main.ts`
```typescript
import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.TCP,
      options: {
        port: 3001,
      },
    },
  );
  
  await app.listen();
  console.log('Microservice is listening');
}
bootstrap();
```

---

## 🔧 Opciones de Transporte

| Transporte | Caso de Uso |
|------------|-------------|
| **TCP** | Comunicación directa, desarrollo |
| **Redis** | Pub/Sub, mensajería |
| **MQTT** | IoT, bajo ancho de banda |
| **RabbitMQ** | Colas de mensajes robustas |
| **Kafka** | Streaming de eventos |
| **gRPC** | Alta performance, contratos fuertes |

---

## 📁 Estructura del Proyecto

```
products-microservice/
├── src/
│   ├── app.module.ts
│   ├── main.ts          # Configuración microservicio
│   └── products/
│       ├── products.controller.ts
│       ├── products.service.ts
│       └── products.module.ts
├── prisma/
│   └── schema.prisma
└── package.json
```

---

## 🎯 Diferencias con API REST

| Aspecto | API REST | Microservicio |
|---------|----------|---------------|
| `main.ts` | `create()` | `createMicroservice()` |
| Protocolo | HTTP | TCP/MQTT/etc |
| Controladores | `@Controller()` | `@Controller()` + `@MessagePattern()` |
| Cliente | HTTP Client | `ClientProxy` |

---

## 📝 Notas Personales

```
Tus notas aquí...
```

---

## ✅ Checklist

- [x] Crear proyecto Nest
- [x] Instalar @nestjs/microservices
- [x] Configurar main.ts como microservicio
- [x] Entender opciones de transporte
- [ ] Continuar a Sección 4: Products Microservice
