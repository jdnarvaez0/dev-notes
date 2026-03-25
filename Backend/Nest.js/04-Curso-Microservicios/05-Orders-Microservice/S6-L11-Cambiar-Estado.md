# S6/L11: Cambiar Estado de la Orden

- **Duración:** 9:33
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=48C7TiiS-z4)

---

## 📋 Resumen

Implementación del cambio de estado de una orden.

---

## 📥 ChangeOrderStatusDto

### `src/orders/dto/change-order-status.dto.ts`
```typescript
import { IsEnum, IsUUID } from 'class-validator';
import { OrderStatus, OrderStatusList } from '../enum/order.enum';

export class ChangeOrderStatusDto {
  @IsUUID()
  id: string;

  @IsEnum(OrderStatus, {
    message: `Valid status are ${OrderStatusList}`,
  })
  status: OrderStatus;
}
```

---

## 🔨 OrdersService - ChangeStatus

```typescript
async changeStatus(changeOrderStatusDto: ChangeOrderStatusDto) {
  const { id, status } = changeOrderStatusDto;
  
  // Verificar que existe
  const order = await this.findOne(id);
  
  if (order.status === status) {
    return order;
  }
  
  return await this.prisma.order.update({
    where: { id },
    data: { status },
    include: {
      orderItems: true,
    },
  });
}
```

---

## 🎮 Controller

```typescript
@MessagePattern({ cmd: 'change_status' })
changeStatus(@Payload() changeOrderStatusDto: ChangeOrderStatusDto) {
  return this.ordersService.changeStatus(changeOrderStatusDto);
}
```

---

## 🏗️ Gateway - Patch

```typescript
@Patch(':id')
changeStatus(
  @Param('id') id: string,
  @Body('status') status: OrderStatus,
) {
  return this.ordersClient
    .send({ cmd: 'change_status' }, { id, status })
    .pipe(catchError(...));
}
```

---

## 📊 Estados de Orden

| Estado | Descripción |
|--------|-------------|
| PENDING | Orden creada, pendiente de procesar |
| DELIVERED | Orden entregada/completada |
| CANCELLED | Orden cancelada |

---

## ✅ Checklist

- [x] Crear ChangeOrderStatusDto
- [x] Implementar changeStatus
- [x] Agregar endpoint PATCH en Gateway
- [x] Validar transiciones de estado
- [ ] 🎉 ¡Curso Completado!
