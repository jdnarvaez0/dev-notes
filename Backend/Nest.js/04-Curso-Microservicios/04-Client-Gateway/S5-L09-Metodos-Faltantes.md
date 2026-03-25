# S5/L09: Implementar Métodos Faltantes

- **Duración:** 10:34
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=j4LluCoPOz4)

---

## 📋 Resumen

Completar todos los endpoints del Products Controller.

---

## 🎮 ProductsController Completo

### `src/products/products.controller.ts`
```typescript
import { 
  Controller, Get, Post, Patch, Delete, 
  Body, Param, Query, Inject, ParseIntPipe 
} from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { catchError } from 'rxjs/operators';
import { PaginationDto } from 'src/common/dto/pagination.dto';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Controller('products')
export class ProductsController {
  constructor(
    @Inject('PRODUCTS_SERVICE') 
    private readonly productsClient: ClientProxy,
  ) {}

  @Post()
  create(@Body() createProductDto: CreateProductDto) {
    return this.productsClient
      .send({ cmd: 'create' }, createProductDto)
      .pipe(catchError((err) => { throw new RpcException(err); }));
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.productsClient.send({ cmd: 'find_all' }, paginationDto);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productsClient
      .send({ cmd: 'find_one' }, { id })
      .pipe(catchError((err) => { throw new RpcException(err); }));
  }

  @Patch(':id')
  update(
    @Param('id') id: string, 
    @Body() updateProductDto: UpdateProductDto,
  ) {
    return this.productsClient
      .send({ cmd: 'update' }, { id, ...updateProductDto })
      .pipe(catchError((err) => { throw new RpcException(err); }));
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productsClient
      .send({ cmd: 'delete' }, { id })
      .pipe(catchError((err) => { throw new RpcException(err); }));
  }
}
```

---

## 📋 DTOs

### `create-product.dto.ts`
```typescript
import { IsString, IsNumber, IsOptional, IsBoolean, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateProductDto {
  @IsString()
  name: string;

  @IsNumber({ maxDecimalPlaces: 4 })
  @Min(0)
  @Type(() => Number)
  price: number;

  @IsOptional()
  @IsBoolean()
  available?: boolean;
}
```

### `update-product.dto.ts`
```typescript
import { PartialType } from '@nestjs/mapped-types';
import { CreateProductDto } from './create-product.dto';

export class UpdateProductDto extends PartialType(CreateProductDto) {}
```

---

## ✅ Checklist

- [x] Implementar POST /products
- [x] Implementar GET /products/:id
- [x] Implementar PATCH /products/:id
- [x] Implementar DELETE /products/:id
- [x] Crear DTOs
- [ ] Continuar a Sección 6: Orders Microservice
