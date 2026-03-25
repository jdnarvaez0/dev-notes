# S4/L10: Actualizar Producto

- **Duración:** 6:15
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=s6Vprrgxx6o)

---

## 📋 Resumen

Implementación de la actualización de productos existentes.

---

## 🔨 ProductsService - Update

```typescript
async update(id: string, updateProductDto: UpdateProductDto) {
  // Verificar que existe
  await this.findOne(id);
  
  return await this.prisma.product.update({
    where: { id },
    data: updateProductDto,
  });
}
```

---

## 🎮 ProductsController - Update

```typescript
@MessagePattern({ cmd: 'update' })
update(@Payload() updateProductDto: UpdateProductDto & { id: string }) {
  const { id, ...data } = updateProductDto;
  return this.productsService.update(id, data);
}
```

---

## 📝 DTO Update

```typescript
// update-product.dto.ts
export class UpdateProductDto extends PartialType(CreateProductDto) {}
```

`PartialType` hace todos los campos opcionales.

---

## ✅ Checklist

- [x] Implementar update en service
- [x] Implementar update en controller
- [x] Validar existencia antes de actualizar
- [ ] Continuar con L11: Eliminar
