# 04 - Guards

> **Concepto Clave**: Los Guards determinan si una request debe ser manejada o no. Son la herramienta perfecta para **autenticación y autorización**.

---

## 🛡️ Ubicación en el Pipeline

```mermaid
graph LR
    A[Request] --> B[Middleware]
    B --> C{Guards}
    C -->|true| D[Interceptors]
    C -->|false| E[403 Forbidden]
    D --> F[Pipes]
    F --> G[Controller]
    
    style C fill:#FF6B6B
    style E fill:#DC143C
```

Los Guards se ejecutan **después de Middleware** y **antes de Pipes/Interceptors**.

---

## 🔧 Anatomía de un Guard

Un Guard debe implementar `CanActivate` y retornar:
- `true` → La request continúa
- `false` → Se lanza `ForbiddenException` (403)
- Una `Promise` o `Observable` del booleano

```typescript
import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean | Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    return this.validateRequest(request);
  }

  private validateRequest(request: any): boolean {
    // Lógica de validación
    return true;
  }
}
```

---

## 🎯 ExecutionContext: Acceso Universal

```mermaid
graph TD
    A[ExecutionContext] --> B[HTTP Context]
    A --> C[WebSocket Context]
    A --> D[RPC Context]
    
    B --> E[Request]
    B --> F[Response]
    
    style A fill:#4ECDC4
```

`ExecutionContext` permite que los Guards funcionen con HTTP, WebSockets y microservicios.

```typescript
canActivate(context: ExecutionContext): boolean {
  // Para HTTP
  const request = context.switchToHttp().getRequest();
  const response = context.switchToHttp().getResponse();
  
  // Para WebSockets
  const client = context.switchToWs().getClient();
  
  // Metadata del handler
  const handler = context.getHandler();
  const controllerClass = context.getClass();
  
  return true;
}
```

---

## 📝 Aplicar Guards

### 1. Guard en un Handler Específico

```typescript
@Controller('users')
export class UsersController {
  @Get()
  @UseGuards(AuthGuard)  // ✅ Solo este endpoint
  findAll() {
    return this.usersService.findAll();
  }

  @Get('public')
  getPublicData() {  // No requiere auth
    return { message: 'Public data' };
  }
}
```

### 2. Guard en Todo el Controlador

```typescript
@Controller('admin')
@UseGuards(AuthGuard, RolesGuard)  // ✅ Todos los endpoints
export class AdminController {
  @Get('dashboard')
  getDashboard() {}

  @Delete('users/:id')
  deleteUser() {}
}
```

### 3. Guard Global

```typescript
// main.ts
const app = await NestFactory.create(AppModule);
app.useGlobalGuards(new AuthGuard());  // ⚠️ No puede usar DI

// O en app.module.ts (con DI)
@Module({
  providers: [
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
  ],
})
export class AppModule {}
```

---

## 🔐 Casos de Uso Reales

### 1. Authentication Guard (JWT)

```typescript
import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const token = this.extractToken(request);

    if (!token) {
      throw new UnauthorizedException('No token provided');
    }

    try {
      const payload = this.jwtService.verify(token);
      request.user = payload;  // ✅ Adjunta user al request
      return true;
    } catch {
      throw new UnauthorizedException('Invalid token');
    }
  }

  private extractToken(request: any): string | null {
    const authHeader = request.headers.authorization;
    if (!authHeader) return null;

    const [type, token] = authHeader.split(' ');
    return type === 'Bearer' ? token : null;
  }
}
```

### 2. Roles Guard (Authorization)

```typescript
import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // Lee metadata del decorator @Roles()
    const requiredRoles = this.reflector.get<string[]>('roles', context.getHandler());
    
    if (!requiredRoles) {
      return true;  // Sin roles requeridos = acceso libre
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user) {
      return false;
    }

    return requiredRoles.some(role => user.roles?.includes(role));
  }
}
```

**Custom Decorator para Roles**:

```typescript
// roles.decorator.ts
import { SetMetadata } from '@nestjs/common';

export const Roles = (...roles: string[]) => SetMetadata('roles', roles);
```

**Uso completo**:

```typescript
@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)  // ✅ Primero auth, luego roles
export class AdminController {
  @Get('users')
  @Roles('admin', 'moderator')  // Solo admin o moderator
  getUsers() {
    return this.usersService.findAll();
  }

  @Delete('users/:id')
  @Roles('admin')  // Solo admin
  deleteUser(@Param('id') id: string) {
    return this.usersService.remove(id);
  }
}
```

### 3. API Throttle Guard (Rate Limiting)

```typescript
import { Injectable, CanActivate, ExecutionContext, HttpException, HttpStatus } from '@nestjs/common';

@Injectable()
export class ThrottleGuard implements CanActivate {
  private requests = new Map<string, number[]>();

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const key = request.ip;  // Puedes usar user.id si está autenticado

    const now = Date.now();
    const windowMs = 60 * 1000;  // 1 minuto
    const maxRequests = 10;

    if (!this.requests.has(key)) {
      this.requests.set(key, []);
    }

    const timestamps = this.requests.get(key)!;
    const recentRequests = timestamps.filter(time => now - time < windowMs);

    if (recentRequests.length >= maxRequests) {
      throw new HttpException('Too Many Requests', HttpStatus.TOO_MANY_REQUESTS);
    }

    recentRequests.push(now);
    this.requests.set(key, recentRequests);

    return true;
  }
}
```

### 4. Public Route Decorator

Para marcar rutas que no requieren autenticación:

```typescript
// public.decorator.ts
import { SetMetadata } from '@nestjs/common';

export const IS_PUBLIC_KEY = 'isPublic';
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);
```

**Actualizar AuthGuard**:

```typescript
@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private jwtService: JwtService,
    private reflector: Reflector,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    const isPublic = this.reflector.get<boolean>(IS_PUBLIC_KEY, context.getHandler());
    
    if (isPublic) {
      return true;  // ✅ Ruta pública, skip auth
    }

    // Resto de la lógica de autenticación...
  }
}
```

**Uso**:

```typescript
@Controller('auth')
export class AuthController {
  @Public()  // ✅ No requiere autenticación
  @Post('login')
  login(@Body() credentials: LoginDto) {
    return this.authService.login(credentials);
  }
}
```

---

## 🔍 Guards vs Middleware

```mermaid
graph TD
    A[Cuando usar Middleware] --> B[Logging general]
    A --> C[CORS]
    A --> D[Rate limiting simple]
    A --> E[Headers modification]
    
    F[Cuando usar Guards] --> G[Autenticación JWT]
    F --> H[Autorización por roles]
    F --> I[Validación de permisos]
    F --> J[Business logic protection]
    
    style A fill:#FF6B6B
    style F fill:#4ECDC4
```

| Característica | Middleware | Guards |
|---------------|-----------|--------|
| **Acceso a ExecutionContext** | ❌ | ✅ |
| **Puede usar Reflector (metadata)** | ❌ | ✅ |
| **Orden de ejecución** | Primero | Segundo |
| **Mejor para** | Logging, CORS | Auth, Roles |

---

## 💡 Pro Tips

### ✅ Orden de Guards Importa

```typescript
@UseGuards(AuthGuard, RolesGuard)  // ✅ Primero valida auth, luego roles
```

Si `AuthGuard` falla, `RolesGuard` ni siquiera se ejecuta.

### ✅ Combina Guards Globales con Específicos

```typescript
// Global: AuthGuard en todas las rutas
// Específico: RolesGuard solo en rutas admin

@Module({
  providers: [
    { provide: APP_GUARD, useClass: JwtAuthGuard },  // Global
  ],
})
export class AppModule {}

@Controller('admin')
@UseGuards(RolesGuard)  // Específico
export class AdminController {}
```

### ✅ Guards para WebSockets

```typescript
@Injectable()
export class WsAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const client = context.switchToWs().getClient();
    const token = client.handshake?.auth?.token;
    
    // Validar token
    return !!token;
  }
}

@WebSocketGateway()
@UseGuards(WsAuthGuard)
export class ChatGateway {}
```

### ✅ Exception Handling en Guards

```typescript
canActivate(context: ExecutionContext): boolean {
  const request = context.switchToHttp().getRequest();
  
  if (!request.user) {
    throw new UnauthorizedException('User not authenticated');  // 401
  }
  
  if (!request.user.isActive) {
    throw new ForbiddenException('User account is disabled');  // 403
  }
  
  return true;
}
```

---

## 🎯 Conceptos Clave para Recordar

1. **Guards = Autorización** (quién puede acceder)
2. **ExecutionContext** da acceso universal al request
3. **Reflector** lee metadata de decorators personalizados
4. **Orden importa**: AuthGuard antes de RolesGuard
5. **@Public() decorator** para rutas sin auth
6. **Guards > Middleware** para lógica de autorización

---

[[03-Middleware|← Anterior: Middleware]] | [[00-Indice|Índice]] | [[05-Interceptors|Siguiente: Interceptors →]]
