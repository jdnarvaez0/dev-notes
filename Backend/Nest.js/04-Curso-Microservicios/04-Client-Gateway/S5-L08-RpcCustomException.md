# S5/L08: Implementar RpcCustomExceptionFilter

- **Duración:** 10:22
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=Rb-XnG2LmG4)

---

## 📋 Resumen

Mejora del Exception Filter para manejar diferentes tipos de errores correctamente.

---

## 🔧 Filter Mejorado

### `src/common/filters/rpc-custom-exception.filter.ts`
```typescript
import { Catch, ExceptionFilter, ArgumentsHost, HttpStatus } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';

@Catch(RpcException)
export class RpcCustomExceptionFilter implements ExceptionFilter {
  catch(exception: RpcException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    
    const error = exception.getError();
    
    // Error estándar con status y message
    if (typeof error === 'object' && 'status' in error && 'message' in error) {
      return response.status(error.status).json({
        status: error.status,
        message: error.message,
      });
    }
    
    // String error
    if (typeof error === 'string') {
      return response.status(HttpStatus.BAD_REQUEST).json({
        status: HttpStatus.BAD_REQUEST,
        message: error,
      });
    }
    
    // Error genérico
    return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      status: HttpStatus.INTERNAL_SERVER_ERROR,
      message: 'Internal server error',
      error: error,
    });
  }
}
```

---

## 🎯 Uso en Microservicio

```typescript
// products-ms
throw new RpcException({
  status: HttpStatus.NOT_FOUND,
  message: `Product with id ${id} not found`,
});
```

---

## 📊 Respuestas de Error

```json
// 404 Not Found
{
  "status": 404,
  "message": "Product with id 123 not found"
}

// 500 Microservice down
{
  "status": 500,
  "message": "Empty response"
}
```

---

## ✅ Checklist

- [x] Mejorar filtro para múltiples tipos
- [x] Manejar errores con status y message
- [x] Probar diferentes escenarios
- [ ] Continuar con L09: Métodos faltantes
