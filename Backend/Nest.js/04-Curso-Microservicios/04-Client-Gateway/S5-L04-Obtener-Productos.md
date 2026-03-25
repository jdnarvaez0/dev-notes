# S5/L04: Obtener Todos los Productos

- **Duración:** 5:08
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=oUdWE-jHf7s)

---

## 📋 Resumen

Implementación del endpoint GET /products con paginación.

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

## 🎮 Controller con Paginación

### `src/products/products.controller.ts`
```typescript
import { Controller, Get, Query } from '@nestjs/common';
import { PaginationDto } from 'src/common/dto/pagination.dto';

@Controller('products')
export class ProductsController {
  constructor(
    @Inject('PRODUCTS_SERVICE') 
    private readonly productsClient: ClientProxy,
  ) {}

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.productsClient.send(
      { cmd: 'find_all' }, 
      paginationDto,
    );
  }
}
```

---

## 📊 Respuesta

```bash
GET /products?page=1&limit=5
```

```json
{
  "data": [...],
  "meta": {
    "total": 100,
    "page": 1,
    "lastPage": 20
  }
}
```

---

## ✅ Checklist

- [x] Crear PaginationDto
- [x] Implementar findAll con paginación
- [x] Probar endpoint
- [ ] Continuar con L05: Payload
