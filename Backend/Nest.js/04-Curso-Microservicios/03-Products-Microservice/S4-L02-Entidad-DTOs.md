# S4/L02: Entidad y DTOs

- **Duración:** 8:26
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=Qet5I3Y5qsg)

---

## 📋 Resumen

Definición de la entidad Producto y los DTOs (Data Transfer Objects) para validación.

---

## 🏗️ Entidad Producto

### `src/products/entities/product.entity.ts`
```typescript
export class Product {
  id: string;
  name: string;
  price: number;
  available: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

---

## 📥 CreateProductDto

### `src/products/dto/create-product.dto.ts`
```typescript
import { IsString, IsNumber, IsBoolean, IsOptional, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateProductDto {
  @IsString()
  name: string;

  @IsNumber({
    maxDecimalPlaces: 4,
  })
  @Min(0)
  @Type(() => Number)
  price: number;

  @IsOptional()
  @IsBoolean()
  available?: boolean;
}
```

---

## 📤 UpdateProductDto

### `src/products/dto/update-product.dto.ts`
```typescript
import { PartialType } from '@nestjs/mapped-types';
import { CreateProductDto } from './create-product.dto';

export class UpdateProductDto extends PartialType(CreateProductDto) {}
```

> **Nota:** Instalar `@nestjs/mapped-types` si no está disponible.

---

## 🔧 Configuración Global de Validación

### `src/main.ts`
```typescript
import { ValidationPipe } from '@nestjs/common';

app.useGlobalPipe(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
  }),
);
```

---

## 📝 Notas

- `class-transformer` convierte tipos automáticamente
- `whitelist: true` elimina propiedades no definidas
- `forbidNonWhitelisted: true` lanza error si hay propiedades extra

---

## ✅ Checklist

- [x] Crear entidad Product
- [x] Crear CreateProductDto
- [x] Crear UpdateProductDto
- [x] Configurar validación global
- [ ] Continuar con L03: Variables de entorno
