# S4/L11: Eliminar un Producto

- **Duración:** 4:16
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=_LKpA1Vu0VE)

---

## 📋 Resumen

Implementación de la eliminación física (hard delete) de productos.

---

## 🔨 ProductsService - Remove

```typescript
async remove(id: string) {
  // Verificar que existe
  await this.findOne(id);
  
  return await this.prisma.product.delete({
    where: { id },
  });
}
```

---

## 🎮 ProductsController - Remove

```typescript
@MessagePattern({ cmd: 'delete' })
remove(@Payload('id') id: string) {
  return this.productsService.remove(id);
}
```

---

## ⚠️ Consideraciones

- Hard delete = Eliminación permanente
- Los datos no se pueden recuperar
- En producción, preferir soft delete

---

## ✅ Checklist

- [x] Implementar remove en service
- [x] Implementar remove en controller
- [x] Verificar existencia antes de eliminar
- [ ] Continuar con L12: Eliminación Suave
