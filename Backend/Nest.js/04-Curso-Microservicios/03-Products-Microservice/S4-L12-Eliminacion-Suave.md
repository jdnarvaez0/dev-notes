# S4/L12: Eliminación Suave | No disponible

- **Duración:** 5:44
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=T6YpUZ7T_EQ)

---

## 📋 Resumen

Implementación de soft delete (eliminación lógica) para mantener el historial de productos.

---

## 🗄️ Actualizar Schema

### `prisma/schema.prisma`
```prisma
model Product {
  id          String    @id @default(uuid())
  name        String
  price       Float
  available   Boolean   @default(true)
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
  
  // Campos para soft delete
  availableAt DateTime?
  deletedAt   DateTime?
}
```

---

## 🔄 Nueva Migración

```bash
npx prisma migrate dev --name soft_delete
```

---

## 🔨 ProductsService - SoftRemove

```typescript
async softRemove(id: string) {
  await this.findOne(id);
  
  return await this.prisma.product.update({
    where: { id },
    data: {
      available: false,
      deletedAt: new Date(),
    },
  });
}
```

---

## 🔍 Modificar FindAll

```typescript
async findAll(paginationDto: PaginationDto) {
  const { page, limit } = paginationDto;
  const total = await this.prisma.product.count({
    where: { deletedAt: null }
  });
  
  const data = await this.prisma.product.findMany({
    where: { deletedAt: null },  // Solo productos no eliminados
    skip: (page - 1) * limit,
    take: limit,
  });
  
  return { data, meta: { total, page, lastPage: Math.ceil(total / limit) } };
}
```

---

## 🎮 Controller - SoftDelete

```typescript
@MessagePattern({ cmd: 'soft_delete' })
softRemove(@Payload('id') id: string) {
  return this.productsService.softRemove(id);
}
```

---

## ✅ Checklist

- [x] Agregar campos de soft delete al schema
- [x] Crear migración
- [x] Implementar softRemove
- [x] Filtrar eliminados en findAll
- [ ] Continuar con L13: Transformar a Microservicio
