# S6/L07: Guardar Orden en Base de Datos

- **Duración:** 3:05
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=noH1-3i4w1s)

---

## 📋 Resumen

Persistencia de la orden en PostgreSQL usando transacciones.

---

## 🔨 OrdersService - Create

```typescript
async create(createOrderDto: CreateOrderDto) {
  const { items } = createOrderDto;
  
  // Calcular totales
  const totalAmount = items.reduce((acc, item) => 
    acc + (item.price * item.quantity), 0);
  
  const totalItems = items.reduce((acc, item) => 
    acc + item.quantity, 0);
  
  // Crear orden con items (transacción)
  const order = await this.prisma.order.create({
    data: {
      totalAmount,
      totalItems,
      orderItems: {
        create: items.map(item => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.price,
        })),
      },
    },
    include: {
      orderItems: true,
    },
  });
  
  return order;
}
```

---

## 🎯 Controller

```typescript
@MessagePattern({ cmd: 'create' })
create(@Payload() createOrderDto: CreateOrderDto) {
  return this.ordersService.create(createOrderDto);
}
```

---

## 📝 Notas

- `include: { orderItems: true }` retorna los items relacionados
- Prisma maneja la transacción automáticamente
- Los items se crean en la misma operación

---

## ✅ Checklist

- [x] Implementar create en service
- [x] Crear orden con items relacionados
- [x] Probar inserción
- [ ] Continuar con L08: Obtener orden
