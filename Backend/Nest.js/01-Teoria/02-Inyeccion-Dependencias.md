# 02 - Inyección de Dependencias (DI)

> **Concepto Clave**: La Inyección de Dependencias es el corazón de NestJS. Permite que el framework maneje la creación y gestión de instancias automáticamente.

---

## 🧠 ¿Qué es DI y Por Qué Importa?

**Sin DI** (forma manual):
```typescript
class UsersController {
  constructor() {
    this.usersService = new UsersService();  // ❌ Acoplamiento fuerte
    this.emailService = new EmailService();  // ❌ Difícil de testear
  }
}
```

**Con DI** (NestJS):
```typescript
class UsersController {
  constructor(
    private readonly usersService: UsersService,  // ✅ NestJS inyecta automáticamente
    private readonly emailService: EmailService,  // ✅ Fácil de mockear en tests
  ) {}
}
```

---

## 📊 Cómo Funciona el Sistema DI

```mermaid
graph LR
    A[NestJS Container] -->|Crea instancia| B[UsersService]
    A -->|Inyecta en| C[UsersController]
    A -->|Inyecta en| D[AuthService]
    
    B -.->|Dependencia| E[DatabaseService]
    A -->|Crea y provee| E
    
    style A fill:#FF6B6B
    style B fill:#4ECDC4
    style C fill:#95E1D3
    style D fill:#95E1D3
```

---

## 🔧 Tipos de Providers

### 1. Class Provider (el más común)

```typescript
@Module({
  providers: [UsersService],  // Forma corta
  // Equivale a:
  // providers: [
  //   {
  //     provide: UsersService,
  //     useClass: UsersService,
  //   }
  // ],
})
export class UsersModule {}
```

### 2. Value Provider (para configuraciones)

```typescript
@Module({
  providers: [
    {
      provide: 'DATABASE_CONNECTION',
      useValue: {
        host: 'localhost',
        port: 5432,
        database: 'mydb',
      },
    },
  ],
})
export class DatabaseModule {}

// Uso:
@Injectable()
export class UsersService {
  constructor(
    @Inject('DATABASE_CONNECTION') private dbConfig: any,
  ) {
    console.log(dbConfig.host);  // localhost
  }
}
```

### 3. Factory Provider (lógica compleja)

```typescript
@Module({
  providers: [
    {
      provide: 'DATABASE_CLIENT',
      useFactory: async (configService: ConfigService) => {
        const client = new DatabaseClient();
        await client.connect(configService.get('DB_URL'));
        return client;
      },
      inject: [ConfigService],  // Dependencias de la factory
    },
  ],
})
export class DatabaseModule {}
```

### 4. Alias Provider

```typescript
@Module({
  providers: [
    UsersService,
    {
      provide: 'USER_REPOSITORY',
      useExisting: UsersService,  // Alias
    },
  ],
})
export class UsersModule {}
```

---

## 🔄 Scopes: Ciclo de Vida de los Providers

```mermaid
graph TD
    A[Request 1] -->|usa| B[DEFAULT Scope]
    C[Request 2] -->|usa| B
    D[Request 3] -->|usa| B
    B[Singleton Instance]
    
    E[Request 1] -->|crea| F[REQUEST Scope Instance 1]
    G[Request 2] -->|crea| H[REQUEST Scope Instance 2]
    
    style B fill:#4CAF50
    style F fill:#FF9800
    style H fill:#FF9800
```

### DEFAULT (Singleton) - Recomendado
Una sola instancia compartida en toda la app.

```typescript
@Injectable()  // DEFAULT por defecto
export class UsersService {
  private counter = 0;  // Se mantiene entre requests
  
  incrementCounter() {
    this.counter++;
  }
}
```

### REQUEST - Para casos específicos
Nueva instancia por cada request HTTP.

```typescript
@Injectable({ scope: Scope.REQUEST })
export class AuditService {
  constructor(@Inject(REQUEST) private request: Request) {}
  
  logAction() {
    console.log(`User: ${this.request.user.id}`);
  }
}
```

⚠️ **Nota**: REQUEST scope afecta el performance. Úsalo solo si necesitas datos específicos del request.

### TRANSIENT - Raramente usado
Nueva instancia cada vez que se inyecta.

```typescript
@Injectable({ scope: Scope.TRANSIENT })
export class LoggerService {
  // Cada componente obtiene su propia instancia
}
```

---

## 🎯 Custom Tokens (String Tokens)

Útil cuando no tienes una clase TypeScript.

```typescript
// constants.ts
export const CACHE_MANAGER = 'CACHE_MANAGER';
export const CONFIG_OPTIONS = 'CONFIG_OPTIONS';

// app.module.ts
@Module({
  providers: [
    {
      provide: CACHE_MANAGER,
      useValue: new Redis(),
    },
  ],
})
export class AppModule {}

// users.service.ts
@Injectable()
export class UsersService {
  constructor(
    @Inject(CACHE_MANAGER) private cacheManager: Redis,
  ) {}
}
```

---

## 🧪 DI y Testing

La DI hace que testear sea trivial:

```typescript
// users.service.spec.ts
describe('UsersService', () => {
  let service: UsersService;
  let mockDatabase: any;

  beforeEach(async () => {
    mockDatabase = {
      find: jest.fn(),
      create: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: 'DATABASE',
          useValue: mockDatabase,  // ✅ Mock inyectado
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should find all users', async () => {
    mockDatabase.find.mockResolvedValue([{ id: 1 }]);
    const result = await service.findAll();
    expect(result).toHaveLength(1);
  });
});
```

---

## 💡 Pro Tips

### ✅ Usa Interfaces para Abstracción

```typescript
// Interfaz
export interface IEmailService {
  sendEmail(to: string, subject: string): Promise<void>;
}

// Implementación
@Injectable()
export class SendGridService implements IEmailService {
  async sendEmail(to: string, subject: string) {
    // Implementación con SendGrid
  }
}

// Módulo
@Module({
  providers: [
    {
      provide: 'IEmailService',
      useClass: SendGridService,  // Fácil de cambiar
    },
  ],
})
export class EmailModule {}
```

### ✅ Evita Inyección Circular

```typescript
// ❌ MAL: users.service.ts importa AuthService, auth.service.ts importa UsersService

// ✅ BIEN: Usa forwardRef()
@Injectable()
export class UsersService {
  constructor(
    @Inject(forwardRef(() => AuthService))
    private authService: AuthService,
  ) {}
}
```

### ✅ Providers Opcionales

```typescript
@Injectable()
export class UsersService {
  constructor(
    @Optional() @Inject('CACHE') private cache?: CacheService,
  ) {
    // cache puede ser undefined
  }
}
```

### ✅ DEFAULT Scope es tu Amigo
El 95% del tiempo usarás DEFAULT scope. REQUEST scope solo para casos muy específicos (audit logs, request tracking).

---

## 🎯 Conceptos Clave para Recordar

1. **DI elimina acoplamiento** - El código es más testeable y mantenible
2. **DEFAULT scope** (singleton) es el estándar
3. **Custom tokens** permiten inyectar valores no-clase
4. **Factories** para lógica de inicialización compleja
5. **@Optional()** para dependencias opcionales

---

[[01-Arquitectura-Fundamentos|← Anterior: Arquitectura]] | [[00-Indice|Índice]] | [[03-Middleware|Siguiente: Middleware →]]
