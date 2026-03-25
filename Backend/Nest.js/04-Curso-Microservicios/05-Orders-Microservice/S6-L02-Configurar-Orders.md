# S6/L02: Configurar OrdersMicroservice

- **Duración:** 5:53
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=EraINCbToiQ)

---

## 📋 Resumen

Configuración del módulo de órdenes y estructura base.

---

## 🔧 Estructura de Carpetas

```
src/
├── config/
│   └── envs.ts
├── orders/
│   ├── dto/
│   ├── entities/
│   ├── orders.controller.ts
│   ├── orders.service.ts
│   └── orders.module.ts
├── app.module.ts
└── main.ts
```

---

## 🎮 Orders Module

### `src/orders/orders.module.ts`
```typescript
import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';

@Module({
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class OrdersModule {}
```

---

## 🎯 Orders Controller Base

### `src/orders/orders.controller.ts`
```typescript
import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @MessagePattern({ cmd: 'create' })
  create() {
    return 'create order';
  }
}
```

---

## ✅ Checklist

- [x] Crear estructura de carpetas
- [x] Crear OrdersModule
- [x] Crear OrdersController base
- [ ] Continuar con L03: Conectar Gateway
