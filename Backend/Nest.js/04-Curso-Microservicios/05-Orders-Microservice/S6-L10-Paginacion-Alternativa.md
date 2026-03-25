# S6/L10: Paginación y Filtro Alternativo

- **Duración:** 7:05
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=_v4GS2vTaKk)

---

## 📋 Resumen

Alternativa para manejar la paginación y filtros de forma más flexible.

---

## 🔄 Status Enum

### `src/orders/enum/order.enum.ts`
```typescript
export enum OrderStatus {
  PENDING = 'PENDING',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED',
}

export const OrderStatusList = [
  OrderStatus.PENDING,
  OrderStatus.DELIVERED,
  OrderStatus.CANCELLED,
];
```

---

## 📥 DTO con Validación de Lista

```typescript
import { OrderStatusList } from '../enum/order.enum';

export class OrderPaginationDto extends PaginationDto {
  @IsOptional()
  @IsIn(OrderStatusList, {
    message: `Valid status are ${OrderStatusList.join(', ')}`,
  })
  status?: OrderStatus;
}
```

---

## 📝 Ventajas

- Mensaje de error personalizado
- Centralización de valores válidos
- Fácil mantenimiento

---

## ✅ Checklist

- [x] Crear enum de estados
- [x] Validar con IsIn
- [x] Mensajes personalizados
- [ ] Continuar con L11: Cambiar estado
