# 05 - Interceptors

> **Concepto Clave**: Los Interceptors pueden ejecutarse **antes y después** del handler. Son perfectos para transformar datos, logging, caching, timeout handling y más.

---

## 🔄 Posición en el Pipeline

```mermaid
graph LR
    A[Request] --> B[Middleware]
    B --> C[Guards]
    C --> D[Interceptor: Before]
    D --> E[Pipes]
    E --> F[Controller Handler]
    F --> G[Interceptor: After]
    G --> H[Response]
    
    style D fill:#9B59B6
    style G fill:#9B59B6
    style F fill:#4ECDC4
```

Los Interceptors **rodean** el handler, permitiendo manipular tanto el request como el response.

---

## 🧩 Anatomía de un Interceptor

```typescript
import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map, tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    console.log('Before...');  // ✅ Antes del handler

    const now = Date.now();
    
    return next
      .handle()  // ✅ Ejecuta el handler
      .pipe(
        tap(() => console.log(`After... ${Date.now() - now}ms`)),  // ✅ Después del handler
      );
  }
}
```

### Componentes Clave:
- **ExecutionContext**: Acceso al request/response
- **CallHandler**: Representa el siguiente paso (handler)
- **next.handle()**: Ejecuta el handler y devuelve un Observable
- **RxJS operators**: `map`, `tap`, `catchError`, etc.

---

## 🎯 Casos de Uso Reales

### 1. Transform Response (Standardización)

Envolver todas las responses en un formato estándar:

```typescript
import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Response<T> {
  data: T;
  statusCode: number;
  timestamp: string;
}

@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<T, Response<T>> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<Response<T>> {
    return next.handle().pipe(
      map(data => ({
        data,
        statusCode: context.switchToHttp().getResponse().statusCode,
        timestamp: new Date().toISOString(),
      })),
    );
  }
}
```

**Antes**:
```json
{ "id": 1, "name": "John" }
```

**Después**:
```json
{
  "data": { "id": 1, "name": "John" },
  "statusCode": 200,
  "timestamp": "2026-01-26T18:00:00.000Z"
}
```

### 2. Logging Interceptor (Performance Tracking)

```typescript
import { Injectable, NestInterceptor, ExecutionContext, CallHandler, Logger } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger(LoggingInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const { method, url } = request;
    const now = Date.now();

    this.logger.log(`→ ${method} ${url}`);

    return next.handle().pipe(
      tap({
        next: () => {
          const response = context.switchToHttp().getResponse();
          const delay = Date.now() - now;
          this.logger.log(`← ${method} ${url} ${response.statusCode} - ${delay}ms`);
        },
        error: (error) => {
          const delay = Date.now() - now;
          this.logger.error(`✗ ${method} ${url} ${error.status || 500} - ${delay}ms`);
        },
      }),
    );
  }
}
```

### 3. Cache Interceptor

```typescript
import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class CacheInterceptor implements NestInterceptor {
  private cache = new Map<string, any>();

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const cacheKey = `${request.method}-${request.url}`;

    // Si está en cache, retornar
    if (this.cache.has(cacheKey)) {
      console.log(`Cache HIT: ${cacheKey}`);
      return of(this.cache.get(cacheKey));
    }

    console.log(`Cache MISS: ${cacheKey}`);

    // Si no, ejecutar handler y guardar en cache
    return next.handle().pipe(
      tap(response => {
        this.cache.set(cacheKey, response);
      }),
    );
  }
}
```

**Uso con decorator personalizado**:

```typescript
// cache.decorator.ts
import { SetMetadata } from '@nestjs/common';

export const CACHE_KEY = 'cache';
export const UseCache = () => SetMetadata(CACHE_KEY, true);
```

```typescript
@Controller('products')
export class ProductsController {
  @Get()
  @UseCache()  // ✅ Cachea este endpoint
  findAll() {
    return this.productsService.findAll();
  }
}
```

### 4. Timeout Interceptor

Cancela requests que tardan demasiado:

```typescript
import { Injectable, NestInterceptor, ExecutionContext, CallHandler, RequestTimeoutException } from '@nestjs/common';
import { Observable, throwError, TimeoutError } from 'rxjs';
import { catchError, timeout } from 'rxjs/operators';

@Injectable()
export class TimeoutInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      timeout(5000),  // 5 segundos
      catchError(err => {
        if (err instanceof TimeoutError) {
          return throwError(() => new RequestTimeoutException('Request took too long'));
        }
        return throwError(() => err);
      }),
    );
  }
}
```

### 5. Exclude Null Values

Limpia la response eliminando valores `null`:

```typescript
import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class ExcludeNullInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map(data => this.removeNullValues(data)),
    );
  }

  private removeNullValues(obj: any): any {
    if (obj === null || obj === undefined) {
      return undefined;
    }

    if (Array.isArray(obj)) {
      return obj.map(item => this.removeNullValues(item)).filter(item => item !== undefined);
    }

    if (typeof obj === 'object') {
      return Object.entries(obj).reduce((acc, [key, value]) => {
        const cleanedValue = this.removeNullValues(value);
        if (cleanedValue !== undefined) {
          acc[key] = cleanedValue;
        }
        return acc;
      }, {} as any);
    }

    return obj;
  }
}
```

---

## 📝 Aplicar Interceptors

### 1. En un Handler Específico

```typescript
@Controller('users')
export class UsersController {
  @Get()
  @UseInterceptors(CacheInterceptor)  // ✅ Solo este endpoint
  findAll() {
    return this.usersService.findAll();
  }
}
```

### 2. En Todo el Controlador

```typescript
@Controller('users')
@UseInterceptors(LoggingInterceptor, TransformInterceptor)
export class UsersController {
  @Get()
  findAll() {}

  @Get(':id')
  findOne() {}
}
```

### 3. Interceptor Global

```typescript
// main.ts
const app = await NestFactory.create(AppModule);
app.useGlobalInterceptors(new LoggingInterceptor());

// O con DI en app.module.ts
@Module({
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
  ],
})
export class AppModule {}
```

---

## 🔄 Flujo Completo con RxJS

```mermaid
graph TD
    A[Request] --> B[intercept ejecutado]
    B --> C[Before: código antes de next.handle]
    C --> D[next.handle ejecuta handler]
    D --> E[Observable stream]
    E --> F[RxJS operators: map, tap, catchError]
    F --> G[After: transformaciones]
    G --> H[Response al cliente]
    
    style C fill:#3498DB
    style F fill:#9B59B6
    style G fill:#E74C3C
```

```typescript
intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
  // ANTES del handler
  console.log('1. Before handler');

  return next.handle().pipe(
    // DESPUÉS del handler
    tap(() => console.log('2. After handler (side effect)')),
    map(data => {
      console.log('3. Transform data');
      return { transformed: data };
    }),
    catchError(err => {
      console.log('4. Error occurred');
      return throwError(() => err);
    }),
  );
}
```

---

## 🎨 Interceptors Avanzados

### Error Interceptor (Global Error Handling)

```typescript
import { Injectable, NestInterceptor, ExecutionContext, CallHandler, HttpException, HttpStatus } from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable()
export class ErrorsInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      catchError(err => {
        if (err instanceof HttpException) {
          return throwError(() => err);
        }

        // Log del error
        console.error('Unexpected error:', err);

        // Retorna error genérico al cliente
        return throwError(() => new HttpException(
          'Internal server error',
          HttpStatus.INTERNAL_SERVER_ERROR,
        ));
      }),
    );
  }
}
```

### Rate Limit con Headers

```typescript
import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class RateLimitInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const response = context.switchToHttp().getResponse();
    const remaining = 100;  // Calculado de tu lógica de rate limiting

    return next.handle().pipe(
      tap(() => {
        response.setHeader('X-RateLimit-Limit', '100');
        response.setHeader('X-RateLimit-Remaining', remaining.toString());
        response.setHeader('X-RateLimit-Reset', Date.now() + 60000);
      }),
    );
  }
}
```

---

## 💡 Pro Tips

### ✅ Orden de Interceptors Importa

```typescript
@UseInterceptors(LoggingInterceptor, TransformInterceptor)

// Before: Logging → Transform
// After: Transform → Logging (orden inverso)
```

Los interceptors forman una "cebolla": el primero es el último en procesar la response.

### ✅ Combina con Custom Decorators

```typescript
// timeout.decorator.ts
import { SetMetadata } from '@nestjs/common';

export const TIMEOUT_KEY = 'timeout';
export const Timeout = (ms: number) => SetMetadata(TIMEOUT_KEY, ms);
```

```typescript
@Injectable()
export class CustomTimeoutInterceptor implements NestInterceptor {
  constructor(private reflector: Reflector) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const timeoutMs = this.reflector.get<number>(TIMEOUT_KEY, context.getHandler()) || 5000;
    
    return next.handle().pipe(timeout(timeoutMs));
  }
}
```

```typescript
@Get()
@Timeout(10000)  // ✅ 10 segundos para este endpoint
findAll() {}
```

### ✅ No Abuses de los Interceptors

Solo úsalos para:
- Transformaciones de response
- Logging
- Cache
- Timeout/Performance tracking

**NO uses interceptors para**:
- Validación (usa Pipes)
- Autorización (usa Guards)
- Lógica de negocio (usa Services)

### ✅ File Upload Interceptor

```typescript
import { FileInterceptor } from '@nestjs/platform-express';

@Post('upload')
@UseInterceptors(FileInterceptor('file'))
uploadFile(@UploadedFile() file: Express.Multer.File) {
  return { filename: file.filename };
}
```

---

## 🎯 Conceptos Clave para Recordar

1. **Interceptors rodean el handler** (before + after)
2. **RxJS operators** permiten transformaciones poderosas
3. **next.handle()** ejecuta el handler y devuelve Observable
4. **Casos de uso**: Transform, Logging, Cache, Timeout
5. **Orden inverso en "after"**: El primero es el último en procesar
6. **Usa decorators personalizados** con Reflector para configuraciones

---

[[04-Guards|← Anterior: Guards]] | [[00-Indice|Índice]] | [[06-Pipes-Validacion|Siguiente: Pipes y Validación →]]
