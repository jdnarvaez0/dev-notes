# S4/L07: Obtener Productos y Paginarlos

- **Duración:** 6:46
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=QNO6X4PCwTw)

---

## 📋 Resumen

Implementación de listado de productos con sistema de paginación.

---

## 📥 PaginationDto

### `src/common/dto/pagination.dto.ts`
```typescript
import { IsOptional, IsPositive } from 'class-validator';
import { Type } from 'class-transformer';

export class PaginationDto {
  @IsOptional()
  @IsPositive()
  @Type(() => Number)
  page?: number = 1;

  @IsOptional()
  @IsPositive()
  @Type(() => Number)
  limit?: number = 10;
}
```

---

## 🔨 ProductsService - FindAll

### `src/products/products.service.ts`
```typescript
import { PaginationDto } from 'src/common/dto/pagination.dto';

async findAll(paginationDto: PaginationDto) {
  const { page, limit } = paginationDto;
  
  const total = await this.prisma.product.count();
  const lastPage = Math.ceil(total / limit);
  
  const data = await this.prisma.product.findMany({
    skip: (page - 1) * limit,
    take: limit,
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

## 🎮 ProductsController - FindAll

```typescript
@MessagePattern({ cmd: 'find_all' })
findAll(@Payload() paginationDto: PaginationDto) {
  return this.productsService.findAll(paginationDto);
}
```

---

## 📊 Respuesta Paginada

```json
{
  "data": [...],
  "meta": {
    "total": 100,
    "page": 1,
    "lastPage": 10
  }
}
```

---

## ✅ Checklist

- [x] Crear PaginationDto
- [x] Implementar findAll con skip/take
- [x] Calcular metadata de paginación
- [x] Probar paginación
- [ ] Continuar con L08: Paginación Prisma
