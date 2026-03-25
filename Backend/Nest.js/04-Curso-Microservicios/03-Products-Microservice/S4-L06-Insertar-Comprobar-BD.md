# S4/L06: Insertar y Comprobar Base de Datos

- **Duración:** 6:27
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=iVXtvBI1tnU)

---

## 📋 Resumen

Implementación del método create y verificación de datos en la base de datos.

---

## 🔨 ProductsService - Create

### `src/products/products.service.ts`
```typescript
import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/common/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createProductDto: CreateProductDto) {
    return await this.prisma.product.create({
      data: createProductDto,
    });
  }
}
```

---

## 🎮 ProductsController - Create

### `src/products/products.controller.ts`
```typescript
import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @MessagePattern({ cmd: 'create' })
  create(@Payload() createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }
}
```

> **Nota:** `@MessagePattern` en lugar de `@Get`, `@Post`, etc.

---

## 🔍 Verificar en Base de Datos

```bash
# Abrir Prisma Studio
npx prisma studio
```

- Navegar a `http://localhost:5555`
- Verificar tabla Product
- Confirmar datos insertados

---

## ✅ Checklist

- [x] Implementar create en service
- [x] Implementar create en controller
- [x] Probar inserción
- [x] Verificar en Prisma Studio
- [ ] Continuar con L07: Obtener y paginar
