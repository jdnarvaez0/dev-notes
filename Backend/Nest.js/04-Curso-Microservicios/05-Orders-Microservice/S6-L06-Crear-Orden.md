# S6/L06: Crear una Nueva Orden

- **Duración:** 11:53
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=flVDaKShgI4)

---

## 📋 Resumen

Implementación de la creación de órdenes con validación de productos.

---

## 📥 CreateOrderDto

### `src/orders/dto/create-order.dto.ts`
```typescript
import { ArrayMinSize, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class OrderItemDto {
  @IsString()
  productId: string;

  @IsNumber()
  @Min(1)
  quantity: number;
}

export class CreateOrderDto {
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items: OrderItemDto[];
}
```

---

## 🏗️ Estructura de Creación

```typescript
async create(createOrderDto: CreateOrderDto) {
  // 1. Validar que productos existen
  // 2. Calcular totales
  // 3. Crear orden con items
  // 4. Retornar orden completa
}
```

---

## 🔍 Validación de Productos

```typescript
// Products Microservice - endpoint de validación
@MessagePattern({ cmd: 'validate_products' })
validateProducts(@Payload() productIds: string[]) {
  // Retorna solo los IDs que existen
}
```

---

## 💰 Cálculo de Totales

```typescript
const totalAmount = items.reduce((acc, item) => {
  return acc + (item.price * item.quantity);
}, 0);

const totalItems = items.reduce((acc, item) => {
  return acc + item.quantity;
}, 0);
```

---

## ✅ Checklist

- [x] Crear CreateOrderDto
- [x] Definir estructura de items
- [x] Entender flujo de validación
- [ ] Continuar con L07: Guardar orden
