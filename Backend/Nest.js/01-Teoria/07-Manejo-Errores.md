# 07 - Manejo de Errores y Excepciones

> **Concepto Clave**: Un backend robusto maneja errores de forma consistente y predecible. NestJS proporciona Exception Filters para interceptar y transformar errores antes de enviarlos al cliente.

---

## 🔄 Flujo de Errores

```mermaid
graph TD
    A[Controller Handler] -->|Lanza Error| B{Exception Filter}
    B -->|HTTP Exception| C[Formatea Response]
    B -->|Error Desconocido| D[500 Internal Server Error]
    C --> E[Cliente recibe JSON estructurado]
    D --> E
    
    style B fill:#E74C3C
    style C fill:#F39C12
    style D fill:#C0392B
```

Cualquier error lanzado en la aplicación pasa por el **Exception Filter Layer**.

---

## 🛠️ HTTP Exceptions Built-in

NestJS incluye excepciones listas para usar:

```typescript
import {
  BadRequestException,      // 400
  UnauthorizedException,     // 401
  ForbiddenException,        // 403
  NotFoundException,         // 404
  ConflictException,         // 409
  GoneException,             // 410
  PayloadTooLargeException,  // 413
  UnprocessableEntityException, // 422
  InternalServerErrorException, // 500
  NotImplementedException,   // 501
  BadGatewayException,       // 502
  ServiceUnavailableException, // 503
  GatewayTimeoutException,   // 504
} from '@nestjs/common';
```

### Uso Básico

```typescript
@Get(':id')
async findOne(@Param('id') id: string) {
  const user = await this.usersService.findOne(id);
  
  if (!user) {
    throw new NotFoundException(`User with ID ${id} not found`);
  }
  
  return user;
}
```

**Response automática**:
```json
{
  "statusCode": 404,
  "message": "User with ID 123 not found",
  "error": "Not Found"
}
```

### Con Mensaje y Error Object

```typescript
throw new BadRequestException({
  statusCode: 400,
  message: 'Validation failed',
  errors: [
    'Email is required',
    'Password must be at least 8 characters',
  ],
});
```

**Response**:
```json
{
  "statusCode": 400,
  "message": "Validation failed",
  "errors": [
    "Email is required",
    "Password must be at least 8 characters"
  ],
  "error": "Bad Request"
}
```

---

## 🎨 Exception Filters Personalizados

### 1. Filter Global para Logging

```typescript
import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus, Logger } from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()  // Captura TODAS las excepciones
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const message =
      exception instanceof HttpException
        ? exception.getResponse()
        : 'Internal server error';

    // Log del error
    this.logger.error(
      `${request.method} ${request.url}`,
      exception instanceof Error ? exception.stack : exception,
    );

    // Response estructurada
    response.status(status).json({
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      method: request.method,
      message: typeof message === 'string' ? message : (message as any).message,
    });
  }
}
```

### 2. Filter Específico para HTTP Exceptions

```typescript
import { ExceptionFilter, Catch, ArgumentsHost, HttpException } from '@nestjs/common';
import { Response } from 'express';

@Catch(HttpException)  // Solo captura HttpException
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const status = exception.getStatus();
    const exceptionResponse = exception.getResponse();

    // Formato consistente
    const errorResponse = {
      statusCode: status,
      timestamp: new Date().toISOString(),
      error: typeof exceptionResponse === 'string' 
        ? exceptionResponse 
        : (exceptionResponse as any).error || 'Error',
      message: typeof exceptionResponse === 'string'
        ? exceptionResponse
        : (exceptionResponse as any).message || 'An error occurred',
    };

    response.status(status).json(errorResponse);
  }
}
```

### 3. Filter para Errores de Base de Datos

```typescript
import { ExceptionFilter, Catch, ArgumentsHost, HttpStatus } from '@nestjs/common';
import { QueryFailedError } from 'typeorm';  // Ejemplo con TypeORM

@Catch(QueryFailedError)
export class DatabaseExceptionFilter implements ExceptionFilter {
  catch(exception: QueryFailedError, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Database error';

    // Detecta errores específicos
    if (exception.message.includes('duplicate key')) {
      status = HttpStatus.CONFLICT;
      message = 'Resource already exists';
    } else if (exception.message.includes('foreign key')) {
      status = HttpStatus.BAD_REQUEST;
      message = 'Invalid reference to related resource';
    }

    response.status(status).json({
      statusCode: status,
      message,
      timestamp: new Date().toISOString(),
    });
  }
}
```

---

## 📝 Aplicar Exception Filters

### 1. Filter en un Handler Específico

```typescript
@Post()
@UseFilters(HttpExceptionFilter)
create(@Body() dto: CreateUserDto) {
  return this.usersService.create(dto);
}
```

### 2. Filter en Todo el Controlador

```typescript
@Controller('users')
@UseFilters(HttpExceptionFilter)
export class UsersController {
  // Todos los endpoints usan el filter
}
```

### 3. Filter Global

```typescript
// main.ts
const app = await NestFactory.create(AppModule);
app.useGlobalFilters(new AllExceptionsFilter());

// O con DI en app.module.ts
@Module({
  providers: [
    {
      provide: APP_FILTER,
      useClass: AllExceptionsFilter,
    },
  ],
})
export class AppModule {}
```

---

## 🎯 Custom Exceptions

Crea excepciones personalizadas para tu dominio:

```typescript
// exceptions/user-not-verified.exception.ts
import { HttpException, HttpStatus } from '@nestjs/common';

export class UserNotVerifiedException extends HttpException {
  constructor(userId: string) {
    super(
      {
        statusCode: HttpStatus.FORBIDDEN,
        message: `User ${userId} has not verified their email`,
        error: 'User Not Verified',
        action: 'Please check your email and verify your account',
      },
      HttpStatus.FORBIDDEN,
    );
  }
}
```

**Uso**:

```typescript
@Post('login')
async login(@Body() credentials: LoginDto) {
  const user = await this.authService.validateUser(credentials);
  
  if (!user.isVerified) {
    throw new UserNotVerifiedException(user.id);
  }
  
  return this.authService.login(user);
}
```

**Response**:
```json
{
  "statusCode": 403,
  "message": "User 123 has not verified their email",
  "error": "User Not Verified",
  "action": "Please check your email and verify your account"
}
```

---

## 🔍 Business Logic Exceptions

Crea excepciones semánticas para lógica de negocio:

```typescript
// exceptions/business-exceptions.ts
import { HttpException, HttpStatus } from '@nestjs/common';

export class InsufficientFundsException extends HttpException {
  constructor(required: number, available: number) {
    super(
      {
        statusCode: HttpStatus.BAD_REQUEST,
        message: 'Insufficient funds',
        required,
        available,
        error: 'Payment Error',
      },
      HttpStatus.BAD_REQUEST,
    );
  }
}

export class OrderAlreadyShippedException extends HttpException {
  constructor(orderId: string) {
    super(
      {
        statusCode: HttpStatus.CONFLICT,
        message: `Order ${orderId} has already been shipped`,
        error: 'Order State Error',
      },
      HttpStatus.CONFLICT,
    );
  }
}

export class ProductOutOfStockException extends HttpException {
  constructor(productId: string, availableUnits: number) {
    super(
      {
        statusCode: HttpStatus.CONFLICT,
        message: 'Product is out of stock',
        productId,
        availableUnits,
        error: 'Inventory Error',
      },
      HttpStatus.CONFLICT,
    );
  }
}
```

**Uso en Service**:

```typescript
@Injectable()
export class OrdersService {
  async createOrder(userId: string, items: OrderItem[]) {
    const user = await this.usersService.findOne(userId);
    const total = this.calculateTotal(items);
    
    if (user.balance < total) {
      throw new InsufficientFundsException(total, user.balance);
    }
    
    for (const item of items) {
      const product = await this.productsService.findOne(item.productId);
      
      if (product.stock < item.quantity) {
        throw new ProductOutOfStockException(product.id, product.stock);
      }
    }
    
    // Crear orden...
  }
}
```

---

## 📊 Logging Estratégico

```mermaid
graph TD
    A[Error Ocurre] --> B{Tipo de Error}
    B -->|4xx Client Error| C[Log INFO]
    B -->|5xx Server Error| D[Log ERROR con Stack]
    C --> E[Response al Cliente]
    D --> F[Alerta a Equipo]
    D --> E
    
    style C fill:#F39C12
    style D fill:#E74C3C
    style F fill:#C0392B
```

### Exception Filter con Logging Inteligente

```typescript
import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus, Logger } from '@nestjs/common';

@Catch()
export class LoggingExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(LoggingExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const message =
      exception instanceof HttpException
        ? exception.getResponse()
        : 'Internal server error';

    // Log según severidad
    if (status >= 500) {
      // Errores del servidor: log completo
      this.logger.error(
        `${request.method} ${request.url} - ${status}`,
        exception instanceof Error ? exception.stack : JSON.stringify(exception),
      );
    } else if (status >= 400) {
      // Errores del cliente: log simple
      this.logger.warn(
        `${request.method} ${request.url} - ${status}: ${JSON.stringify(message)}`,
      );
    }

    response.status(status).json({
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      message: typeof message === 'object' ? (message as any).message : message,
    });
  }
}
```

---

## 🛡️ Protección de Información Sensible

**NUNCA expongas** información interna en producción:

```typescript
@Catch()
export class ProductionExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(ProductionExceptionFilter.name);
  private readonly isProduction = process.env.NODE_ENV === 'production';

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    // Log completo interno
    this.logger.error(
      `${request.method} ${request.url}`,
      exception instanceof Error ? exception.stack : exception,
    );

    // Response segura
    const errorResponse = {
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      message: this.getClientSafeMessage(exception, status),
      // ✅ Solo en desarrollo
      ...((!this.isProduction && exception instanceof Error) && {
        stack: exception.stack,
        details: exception,
      }),
    };

    response.status(status).json(errorResponse);
  }

  private getClientSafeMessage(exception: unknown, status: number): string {
    if (exception instanceof HttpException) {
      const response = exception.getResponse();
      return typeof response === 'string' ? response : (response as any).message;
    }

    // En producción, no exponer detalles internos
    if (this.isProduction) {
      return status >= 500 
        ? 'Internal server error' 
        : 'An error occurred';
    }

    // En desarrollo, mostrar más info
    return exception instanceof Error ? exception.message : 'Unknown error';
  }
}
```

---

## 💡 Pro Tips

### ✅ Jerarquía de Exception Filters

```typescript
// 1. Global filter (catch all)
app.useGlobalFilters(new AllExceptionsFilter());

// 2. Filter específico en controlador
@UseFilters(HttpExceptionFilter)

// 3. Filter en handler individual
@UseFilters(ValidationExceptionFilter)
```

El más específico tiene prioridad.

### ✅ Integración con Servicios de Monitoring

```typescript
@Catch()
export class MonitoringExceptionFilter implements ExceptionFilter {
  constructor(
    private readonly sentryService: SentryService,
    private readonly datadogService: DatadogService,
  ) {}

  catch(exception: unknown, host: ArgumentsHost) {
    // Envía a Sentry
    if (exception instanceof Error) {
      this.sentryService.captureException(exception);
    }

    // Métrica en Datadog
    this.datadogService.increment('api.errors', {
      status: exception instanceof HttpException ? exception.getStatus() : 500,
      path: host.switchToHttp().getRequest().url,
    });

    // ... resto del handling
  }
}
```

### ✅ Validación de Errores Inesperados

```typescript
if (!(exception instanceof HttpException)) {
  // Este error NO debería ocurrir
  // Alerta al equipo de desarrollo
  this.alertService.notifyUnexpectedError(exception);
}
```

### ✅ Manejo de Async Errors

Los errores en Promises también son capturados:

```typescript
@Get(':id')
async findOne(@Param('id') id: string) {
  // Si la Promise rechaza, el filter lo captura
  const user = await this.usersService.findOne(id);
  
  if (!user) {
    throw new NotFoundException();  // ✅ Capturado
  }
  
  return user;
}
```

---

## 🎯 Conceptos Clave para Recordar

1. **Exception Filters capturan y transforman errores** antes de enviarlos al cliente
2. **HTTP Exceptions built-in** para casos comunes (404, 401, 400, etc.)
3. **Custom Exceptions** para lógica de negocio específica
4. **@Catch()** sin argumentos captura todas las excepciones
5. **Logging estratégico**: 4xx = warn, 5xx = error con stack
6. **Nunca expongas información sensible** en producción
7. **Filters globales + específicos** para máxima flexibilidad

---

## 🏁 Conclusión de la Guía

¡Felicidades! Has completado la guía de conceptos fundamentales para backends robustos con NestJS.

**Próximos pasos**:
- Practica implementando estos conceptos en un proyecto real
- Investiga temas avanzados: Microservicios, GraphQL, Testing, WebSockets
- Lee la documentación oficial: https://docs.nestjs.com

**Recuerda**: Un backend robusto es:
- ✅ **Modular** (Arquitectura clara)
- ✅ **Testeable** (Inyección de Dependencias)
- ✅ **Seguro** (Middleware, Guards)
- ✅ **Confiable** (Interceptors, Pipes, Error Handling)

---

[[06-Pipes-Validacion|← Anterior: Pipes y Validación]] | [[00-Indice|Volver al Índice]]
