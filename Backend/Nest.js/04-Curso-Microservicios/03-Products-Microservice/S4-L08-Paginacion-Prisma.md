# S4/L08: Paginar mediante Prisma

- **Duración:** 7:04
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=1nHR8n0Qmpc)

---

## 📋 Resumen

Optimización de la paginación usando características avanzadas de Prisma.

---

## 🔄 Paginación Cursor-based (Opcional)

```typescript
// Alternativa a offset-based
async findAllCursor(paginationDto: PaginationDto) {
  const { cursor, limit = 10 } = paginationDto;
  
  return await this.prisma.product.findMany({
    take: limit,
    skip: cursor ? 1 : 0,
    cursor: cursor ? { id: cursor } : undefined,
    orderBy: { id: 'asc' },
  });
}
```

---

## 🎯 Mejores Prácticas

| Método | Pros | Contras |
|--------|------|---------|
| **Offset** | Simple, permite saltar páginas | Lento en datasets grandes |
| **Cursor** | Rápido, consistente | No permite saltar páginas |

---

## 📝 Notas

- Offset-based es suficiente para la mayoría de casos
- Cursor-based es mejor para feeds infinitos
- Prisma maneja ambos métodos eficientemente

---

## ✅ Checklist

- [x] Entender opciones de paginación
- [x] Implementar offset-based
- [ ] Implementar cursor-based (opcional)
- [ ] Continuar con L09: Buscar por ID
