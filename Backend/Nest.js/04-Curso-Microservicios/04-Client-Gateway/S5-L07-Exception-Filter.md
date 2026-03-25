# S5/L07: Microservice Exception Filter

- **Duración:** 8:08
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=wk_FtLJDQgA)

---

## 📋 Resumen

Creación de un Exception Filter para manejar errores de microservicios de forma centralizada.

---

## 🔧 Crear Exception Filter

### `src/common/filters/rpc-custom-exception.filter.ts`
```typescript
import { Catch, RpcExceptionFilter, ArgumentsHost } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { Observable, throwError } from 'rxjs';

@Catch(RpcException)
export class RpcCustomExceptionFilter 
  implements RpcExceptionFilter<RpcException> {
  catch(exception: RpcException, host: ArgumentsHost): Observable<any> {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    
    const rpcError = exception.getError();
    
    if (rpcError.toString().includes('Empty response')) {
      return response.status(500).json({
        status: 500,
        message: rpcError.toString().substring(0, 100),
      });
    }
    
    return throwError(() => rpcError);
  }
}
```

---

## 🌐 Uso Global

### `src/main.ts`
```typescript
import { RpcCustomExceptionFilter } from './common/filters/rpc-custom-exception.filter';

app.useGlobalFilters(new RpcCustomExceptionFilter());
```

---

## 📝 Notas

- Los filtros capturan excepciones específicas
- `Empty response` indica que el microservicio no está disponible
- Permite personalizar respuestas de error

---

## ✅ Checklist

- [x] Crear RpcCustomExceptionFilter
- [x] Aplicar filtro global
- [x] Manejar Empty response
- [ ] Continuar con L08: Implementar Filter
