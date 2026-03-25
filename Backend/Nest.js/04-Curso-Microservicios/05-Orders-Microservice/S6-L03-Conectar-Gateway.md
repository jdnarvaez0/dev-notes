# S6/L03: Conecta Gateway y OrdersMicroservice

- **Duración:** 9:23
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=Ca3OJ6_9S3U)

---

## 📋 Resumen

Conexión del Client Gateway con el Orders Microservice.

---

## 🔧 Gateway - Agregar Variables

### `client-gateway/.env`
```
PORT=3000
PRODUCTS_MICROSERVICE_HOST=localhost
PRODUCTS_MICROSERVICE_PORT=3001
ORDERS_MICROSERVICE_HOST=localhost
ORDERS_MICROSERVICE_PORT=3002
```

---

## 🔌 Gateway - Configurar Cliente

### `client-gateway/src/config/envs.ts`
```typescript
interface EnvVars {
  PORT: number;
  PRODUCTS_MICROSERVICE_HOST: string;
  PRODUCTS_MICROSERVICE_PORT: number;
  ORDERS_MICROSERVICE_HOST: string;
  ORDERS_MICROSERVICE_PORT: number;
}

const envsSchema = joi.object({
  PORT: joi.number().required(),
  PRODUCTS_MICROSERVICE_HOST: joi.string().required(),
  PRODUCTS_MICROSERVICE_PORT: joi.number().required(),
  ORDERS_MICROSERVICE_HOST: joi.string().required(),
  ORDERS_MICROSERVICE_PORT: joi.number().required(),
});

export const envs = {
  port: envVars.PORT,
  productsMicroservice: {
    host: envVars.PRODUCTS_MICROSERVICE_HOST,
    port: envVars.PRODUCTS_MICROSERVICE_PORT,
  },
  ordersMicroservice: {
    host: envVars.ORDERS_MICROSERVICE_HOST,
    port: envVars.ORDERS_MICROSERVICE_PORT,
  },
};
```

---

## 🎮 Gateway - Orders Controller

### `client-gateway/src/orders/orders.controller.ts`
```typescript
import { Controller, Get, Post, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

@Controller('orders')
export class OrdersController {
  constructor(
    @Inject('ORDERS_SERVICE') 
    private readonly ordersClient: ClientProxy,
  ) {}

  @Get()
  findAll() {
    return this.ordersClient.send({ cmd: 'create' }, {});
  }
}
```

---

## 📦 Gateway - Orders Module

### `client-gateway/src/orders/orders.module.ts`
```typescript
import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { envs } from 'src/config/envs';

@Module({
  controllers: [OrdersController],
  imports: [
    ClientsModule.register([
      {
        name: 'ORDERS_SERVICE',
        transport: Transport.TCP,
        options: {
          host: envs.ordersMicroservice.host,
          port: envs.ordersMicroservice.port,
        },
      },
    ]),
  ],
})
export class OrdersModule {}
```

---

## ✅ Checklist

- [x] Agregar variables de orders
- [x] Configurar cliente Orders en Gateway
- [x] Crear OrdersController en Gateway
- [ ] Continuar con L04: Docker + PostgreSQL
