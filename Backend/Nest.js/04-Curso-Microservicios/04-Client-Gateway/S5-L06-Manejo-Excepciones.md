# S5/L06: Manejo de Excepciones

- **Duración:** 8:26
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=DYwqxspZUYc)

---

## 📋 Resumen

Implementación de manejo de errores provenientes de microservicios.

---

## ⚠️ El Problema

Los errores de microservicios no se propagan automáticamente al cliente HTTP.

```typescript
// En microservicio
throw new NotFoundException('Product not found');

// En gateway - llega como error genérico
```

---

## 🔧 Solución - Capturar Errores

### `src/products/products.controller.ts`
```typescript
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

@Get(':id')
findOne(@Param('id') id: string) {
  return this.productsClient.send({ cmd: 'find_one' }, { id }).pipe(
    catchError((err) => {
      throw new RpcException(err);
    }),
  );
}
```

---

## 🎯 RpcException

```typescript
import { RpcException } from '@nestjs/microservices';

// Propaga el error correctamente al cliente HTTP
throw new RpcException({
  status: HttpStatus.NOT_FOUND,
  message: 'Product not found',
});
```

---

## ✅ Checklist

- [x] Entender problema de excepciones
- [x] Usar catchError de RxJS
- [x] Implementar RpcException
- [ ] Continuar con L07: Exception Filter
