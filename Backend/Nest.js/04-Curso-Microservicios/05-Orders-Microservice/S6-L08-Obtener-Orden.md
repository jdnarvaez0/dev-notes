# S6/L08: Obtener Orden por ID

- **Duración:** 5:45
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=EJRzkhhDW4E)

---

## 📋 Resumen

Implementación de búsqueda de orden por ID con sus items.

---

## 🔨 OrdersService - FindOne

```typescript
import { NotFoundException } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';

async findOne(id: string) {
  const order = await this.prisma.order.findUnique({
    where: { id },
    include: {
      orderItems: true,
    },
  });
  
  if (!order) {
    throw new RpcException({
      status: 404,
      message: `Order with id ${id} not found`,
    });
  }
  
  return order;
}
```

---

## 🎮 Controller

```typescript
@MessagePattern({ cmd: 'find_one' })
findOne(@Payload('id') id: string) {
  return this.ordersService.findOne(id);
}
```

---

## 📊 Respuesta

```json
{
  "id": "uuid",
  "totalAmount": 150.00,
  "totalItems": 3,
  "status": "PENDING",
  "paid": false,
  "createdAt": "2024-01-15T10:30:00Z",
  "orderItems": [
    {
      "id": "uuid",
      "productId": "uuid",
      "quantity": 2,
      "price": 50.00
    }
  ]
}
```

---

## ✅ Checklist

- [x] Implementar findOne
- [x] Incluir orderItems
- [x] Manejar not found con RpcException
- [ ] Continuar con L09: Paginación
