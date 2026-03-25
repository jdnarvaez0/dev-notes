# S4/L09: Retornar Producto por ID

- **Duración:** 3:23
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=meQwLtoJY_g)

---

## 📋 Resumen

Implementación de la búsqueda de un producto específico por su ID.

---

## 🔨 ProductsService - FindOne

```typescript
import { NotFoundException } from '@nestjs/common';

async findOne(id: string) {
  const product = await this.prisma.product.findUnique({
    where: { id },
  });
  
  if (!product) {
    throw new NotFoundException(`Product with id ${id} not found`);
  }
  
  return product;
}
```

---

## 🎮 ProductsController - FindOne

```typescript
@MessagePattern({ cmd: 'find_one' })
findOne(@Payload('id') id: string) {
  return this.productsService.findOne(id);
}
```

> Nota: `@Payload('id')` extrae solo el campo id del payload.

---

## ✅ Checklist

- [x] Implementar findOne
- [x] Manejar NotFoundException
- [x] Probar búsqueda por ID
- [ ] Continuar con L10: Actualizar
