# 03 - Middleware

> **Concepto Clave**: Los Middleware son funciones que se ejecutan **antes** de que la request llegue al controlador. Perfectos para logging, validación temprana, modificación de headers, etc.

---

## 🔄 Flujo de Ejecución

```mermaid
graph LR
    A[Cliente] -->|Request| B[Middleware 1]
    B --> C[Middleware 2]
    C --> D[Middleware N]
    D --> E[Guards]
    E --> F[Interceptors Before]
    F --> G[Pipes]
    G --> H[Controller]
    H --> I[Interceptors After]
    I -->|Response| A
    
    style B fill:#FF6B6B
    style C fill:#FF6B6B
    style D fill:#FF6B6B
    style H fill:#4ECDC4
```

Los Middleware son **la primera línea de defensa**. Se ejecutan antes que Guards, Interceptors y Pipes.

---

## 🛠️ Tipos de Middleware

### 1. Middleware Funcional (Simple)

Ideal para lógica simple sin dependencias.

```typescript
// logger.middleware.ts
import { Request, Response, NextFunction } from 'express';

export function loggerMiddleware(req: Request, res: Response, next: NextFunction) {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();  // ✅ SIEMPRE llama next() o envía una response
}
```

### 2. Middleware de Clase (Complejo)

Cuando necesitas inyectar dependencias.

```typescript
// logger.middleware.ts
import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  constructor(private readonly loggerService: LoggerService) {}  // DI funciona aquí

  use(req: Request, res: Response, next: NextFunction) {
    this.loggerService.log(`${req.method} ${req.url}`);
    next();
  }
}
```

---

## 📝 Aplicar Middleware

### En un Módulo Específico

```typescript
// users.module.ts
import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { LoggerMiddleware } from './logger.middleware';

@Module({
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes('users');  // Solo para /users/*
  }
}
```

### Con Rutas Específicas

```typescript
configure(consumer: MiddlewareConsumer) {
  consumer
    .apply(LoggerMiddleware)
    .forRoutes(
      { path: 'users', method: RequestMethod.GET },
      { path: 'users/:id', method: RequestMethod.DELETE },
    );
}
```

### Excluir Rutas

```typescript
configure(consumer: MiddlewareConsumer) {
  consumer
    .apply(LoggerMiddleware)
    .exclude(
      { path: 'users/health', method: RequestMethod.GET },
      'users/metrics',
    )
    .forRoutes(UsersController);
}
```

### Múltiples Middleware (orden importa)

```typescript
configure(consumer: MiddlewareConsumer) {
  consumer
    .apply(CorsMiddleware, LoggerMiddleware, AuthMiddleware)  // Se ejecutan en orden
    .forRoutes('*');  // Para todas las rutas
}
```

---

## 🎯 Casos de Uso Reales

### 1. Request Logging

```typescript
@Injectable()
export class RequestLoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const startTime = Date.now();

    res.on('finish', () => {
      const duration = Date.now() - startTime;
      console.log(
        `${req.method} ${req.url} - ${res.statusCode} - ${duration}ms`
      );
    });

    next();
  }
}
```

### 2. API Key Validation

```typescript
@Injectable()
export class ApiKeyMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const apiKey = req.headers['x-api-key'];

    if (!apiKey || apiKey !== process.env.API_KEY) {
      throw new UnauthorizedException('Invalid API Key');
    }

    next();
  }
}
```

### 3. Request ID Tracking

```typescript
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class RequestIdMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    req['requestId'] = uuidv4();  // Agrega ID único a cada request
    res.setHeader('X-Request-ID', req['requestId']);
    next();
  }
}
```

### 4. Rate Limiting Simple

```typescript
@Injectable()
export class RateLimitMiddleware implements NestMiddleware {
  private requests = new Map<string, number[]>();

  use(req: Request, res: Response, next: NextFunction) {
    const ip = req.ip;
    const now = Date.now();
    const windowMs = 60 * 1000;  // 1 minuto
    const maxRequests = 100;

    if (!this.requests.has(ip)) {
      this.requests.set(ip, []);
    }

    const timestamps = this.requests.get(ip)!;
    const recentRequests = timestamps.filter(time => now - time < windowMs);

    if (recentRequests.length >= maxRequests) {
      throw new HttpException('Too Many Requests', HttpStatus.TOO_MANY_REQUESTS);
    }

    recentRequests.push(now);
    this.requests.set(ip, recentRequests);

    next();
  }
}
```

---

## 🔍 Middleware vs Guards vs Interceptors

```mermaid
graph TD
    A[Request] --> B{Middleware}
    B -->|Modifica request| C{Guards}
    C -->|Autoriza?| D{Interceptors Before}
    D --> E[Pipes]
    E --> F[Controller Handler]
    F --> G{Interceptors After}
    G --> H[Response]
    
    B -.->|Logging, CORS| B
    C -.->|Auth, Roles| C
    D -.->|Transform| D
    G -.->|Cache, Transform| G
    
    style B fill:#FF6B6B
    style C fill:#FFA07A
    style D fill:#98D8C8
    style G fill:#98D8C8
```

| Característica | Middleware | Guards | Interceptors |
|---------------|-----------|---------|-------------|
| **Cuándo se ejecuta** | Primero | Después de Middleware | Antes y después del handler |
| **Acceso a ExecutionContext** | ❌ No | ✅ Sí | ✅ Sí |
| **Puede transformar response** | ❌ No | ❌ No | ✅ Sí |
| **Uso típico** | Logging, CORS | Auth, Roles | Transform, Cache |

---

## 💡 Pro Tips

### ✅ Middleware Global

Para aplicar a toda la app:

```typescript
// main.ts
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.use(loggerMiddleware);  // ✅ Función middleware global
  
  await app.listen(3000);
}
```

⚠️ **Nota**: Middleware globales en `main.ts` NO pueden usar DI. Para DI, usa un módulo.

### ✅ Middleware para CORS (usa el built-in)

```typescript
// main.ts
const app = await NestFactory.create(AppModule);
app.enableCors({
  origin: 'https://myapp.com',
  credentials: true,
});
```

### ✅ Orden de Ejecución Importa

```typescript
consumer
  .apply(
    CorsMiddleware,      // 1. Primero CORS
    AuthMiddleware,      // 2. Luego Auth
    LoggerMiddleware,    // 3. Finalmente Logging
  )
  .forRoutes('*');
```

### ✅ No Uses Middleware para Autorización Compleja

Para roles, permisos, etc., usa **Guards** (próxima nota). Middleware es mejor para validaciones simples como API keys.

---

## 🎯 Conceptos Clave para Recordar

1. **Middleware se ejecuta primero** en el pipeline de requests
2. **Funcional vs Clase**: Usa funcional para lógica simple, clase para DI
3. **Siempre llama `next()`** o envía una response
4. **Casos de uso**: Logging, CORS, validación temprana, rate limiting
5. **Para auth compleja usa Guards**, no middleware

---

[[02-Inyeccion-Dependencias|← Anterior: Inyección de Dependencias]] | [[00-Indice|Índice]] | [[04-Guards|Siguiente: Guards →]]
