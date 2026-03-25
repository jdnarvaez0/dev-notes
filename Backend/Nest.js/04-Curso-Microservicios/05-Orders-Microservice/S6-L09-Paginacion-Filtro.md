# S6/L09: Paginación y Filtro

- **Duración:** 9:52
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=LMy5rtlQoIA)

---

## 📋 Resumen

Implementación de listado de órdenes con paginación y filtros por estado.

---

## 📥 OrderPaginationDto

### `src/orders/dto/order-pagination.dto.ts`
```typescript
import { IsEnum, IsOptional } from 'class-validator';
import { OrderStatus } from '@prisma/client';
import { PaginationDto } from 'src/common/dto/pagination.dto';

export class OrderPaginationDto extends PaginationDto {
  @IsOptional()
  @IsEnum(OrderStatus)
  status?: OrderStatus;
}
```

---

## 🔨 OrdersService - FindAll

```typescript
async findAll(orderPaginationDto: OrderPaginationDto) {
  const { page, limit, status } = orderPaginationDto;
  
  const where = status ? { status } : {};
  
  const total = await this.prisma.order.count({ where });
  const lastPage = Math.ceil(total / limit);
  
  const data = await this.prisma.order.findMany({
    where,
    skip: (page - 1) * limit,
    take: limit,
    include: {
      orderItems: {
        select: {
          productId: true,
          quantity: true,
          price: true,
        },
      },
    },
  });
  
  return {
    data,
    meta: {
      total,
      page,
      lastPage,
    },
  };
}
```

---

## 🎮 Controller

```typescript
@MessagePattern({ cmd: 'find_all' })
findAll(@Payload() orderPaginationDto: OrderPaginationDto) {
  return this.ordersService.findAll(orderPaginationDto);
}
```

---

## 🏗️ Gateway - OrdersController

```typescript
@Get()
findAll(
  @Query() orderPaginationDto: OrderPaginationDto,
) {
  return this.ordersClient.send(
    { cmd: 'find_all' },
    orderPaginationDto,
  ).pipe(catchError(...));
}
```

---

## ✅ Checklist

- [x] Crear OrderPaginationDto con status
- [x] Implementar findAll con filtro
- [x] Configurar Gateway
- [ ] Continuar con L10: Filtro alternativo
