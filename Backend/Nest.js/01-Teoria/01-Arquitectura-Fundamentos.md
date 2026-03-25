# 01 - Arquitectura y Fundamentos de NestJS

> **Concepto Clave**: NestJS usa una arquitectura modular inspirada en Angular, basada en tres pilares: **Módulos**, **Controladores** y **Servicios**.

---

## 🏗️ Los Tres Pilares

```mermaid
graph TD
    A[Cliente HTTP] -->|Request| B[Controller]
    B -->|Delega lógica| C[Service]
    C -->|Accede a datos| D[Repository/DB]
    D -->|Retorna datos| C
    C -->|Procesa| B
    B -->|Response| A
    
    style B fill:#4CAF50
    style C fill:#2196F3
    style D fill:#FF9800
```

### 1. **Módulos** (@Module)
Los módulos son contenedores que organizan tu aplicación. Cada funcionalidad va en su propio módulo.

#### 🎯 ¿Para qué sirven?
- **Organización**: Agrupan código relacionado (users, products, auth)
- **Encapsulación**: Ocultan implementaciones internas
- **Reutilización**: Se pueden importar en otros módulos
- **Lazy Loading**: Permiten cargar funcionalidades bajo demanda
- **Testing**: Facilitan el testing aislado de features

#### 📦 Anatomía de un Módulo

```typescript
// users.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { User } from './entities/user.entity';
import { EmailModule } from '../email/email.module';

@Module({
  imports: [                      // Módulos externos que necesitas
    TypeOrmModule.forFeature([User]),
    EmailModule,
  ],
  controllers: [UsersController], // Controladores de este módulo
  providers: [UsersService],      // Servicios disponibles en este módulo
  exports: [UsersService],        // Qué exponer a otros módulos
})
export class UsersModule {}
```

#### ✨ Tipos de Módulos

**Feature Module** (módulo de funcionalidad):
```typescript
// Agrupa una funcionalidad específica
@Module({
  imports: [TypeOrmModule.forFeature([Product])],
  controllers: [ProductsController],
  providers: [ProductsService],
  exports: [ProductsService],
})
export class ProductsModule {}
```

**Shared Module** (módulo compartido):
```typescript
// Funcionalidad reutilizable en toda la app
@Module({
  providers: [LoggerService, ConfigService],
  exports: [LoggerService, ConfigService],  // Expone para todos
})
export class SharedModule {}
```

**Global Module** (módulo global):
```typescript
// Disponible en TODA la app sin importarlo
import { Global, Module } from '@nestjs/common';

@Global()  // ✅ Hace el módulo global
@Module({
  providers: [DatabaseService],
  exports: [DatabaseService],
})
export class DatabaseModule {}
```

#### 🔄 Módulos Dinámicos

```typescript
// database.module.ts
import { Module, DynamicModule } from '@nestjs/common';

@Module({})
export class DatabaseModule {
  static forRoot(options: DbOptions): DynamicModule {
    return {
      module: DatabaseModule,
      providers: [
        {
          provide: 'DB_OPTIONS',
          useValue: options,
        },
        DatabaseService,
      ],
      exports: [DatabaseService],
    };
  }
}

// Uso:
@Module({
  imports: [
    DatabaseModule.forRoot({ host: 'localhost', port: 5432 }),
  ],
})
export class AppModule {}
```

### 2. **Controladores** (@Controller)
Manejan las peticiones HTTP y delegan la lógica de negocio a los servicios.

#### 🎯 ¿Para qué sirven?
- **Manejo de rutas**: Definen endpoints de la API
- **Reciben requests**: Capturan datos del cliente (body, params, query, headers)
- **Delegan lógica**: Llaman a servicios para procesar
- **Retornan responses**: Envían respuestas HTTP al cliente
- **Validación de entrada**: Aplican pipes y guards
- **NO contienen lógica de negocio**: Solo orquestan

#### 📡 Anatomía de un Controlador

```typescript
// users.controller.ts
import { 
  Controller, 
  Get, 
  Post, 
  Put, 
  Delete,
  Body, 
  Param, 
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')  // Ruta base: /users
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // GET /users
  @Get()
  findAll(@Query('page') page: number = 1, @Query('limit') limit: number = 10) {
    return this.usersService.findAll(page, limit);
  }

  // GET /users/:id
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(+id);
  }

  // POST /users
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  // PUT /users/:id
  @Put(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(+id, updateUserDto);
  }

  // DELETE /users/:id
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }
}
```

#### 🔧 Decorators de Controladores

```typescript
// Métodos HTTP
@Get()      // GET request
@Post()     // POST request
@Put()      // PUT request
@Patch()    // PATCH request
@Delete()   // DELETE request
@Options()  // OPTIONS request
@Head()     // HEAD request
@All()      // Cualquier método

// Captura de datos
@Param('id')           // Path parameter: /users/:id
@Body()                // Request body: JSON payload
@Query('search')       // Query string: /users?search=john
@Headers('authorization') // HTTP headers
@Req() request         // Request completo
@Res() response        // Response completo (usar con cuidado)

// Configuración
@HttpCode(201)         // Status code personalizado
@Header('X-Custom', 'value')  // Header personalizado
@Redirect('https://nestjs.com', 301)  // Redirección
```

#### 📝 Ejemplo Real: CRUD Completo

```typescript
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  // GET /products?category=electronics&minPrice=100
  @Get()
  async findAll(
    @Query('category') category?: string,
    @Query('minPrice') minPrice?: number,
  ) {
    return this.productsService.findAll({ category, minPrice });
  }

  // GET /products/featured
  @Get('featured')
  async getFeatured() {
    return this.productsService.findFeatured();
  }

  // GET /products/:id
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.productsService.findOne(+id);
  }

  // POST /products
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }

  // PATCH /products/:id
  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
  ) {
    return this.productsService.update(+id, updateProductDto);
  }

  // DELETE /products/:id
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string) {
    await this.productsService.remove(+id);
  }
}
```

#### ⚠️ Lo que NO debe hacer un controlador

```typescript
// ❌ MAL: Lógica de negocio en el controlador
@Post()
create(@Body() dto: CreateUserDto) {
  const user = { ...dto, createdAt: new Date() };
  this.database.save(user);  // ❌ Acceso directo a DB
  this.emailService.send(user.email);  // ❌ Lógica de negocio
  return user;
}

// ✅ BIEN: Delega al servicio
@Post()
create(@Body() dto: CreateUserDto) {
  return this.usersService.create(dto);  // ✅ Solo delega
}
```

### 3. **Servicios** (@Injectable)
Contienen la lógica de negocio. Son clases inyectables que pueden usarse en múltiples lugares.

#### 🎯 ¿Para qué sirven?
- **Lógica de negocio**: Procesan y validan datos
- **Acceso a datos**: Interactúan con bases de datos
- **Reutilización**: Se usan en múltiples controladores
- **Testing**: Fáciles de testear de forma aislada
- **Separación de responsabilidades**: Mantienen código limpio
- **Comunicación con APIs**: Llaman a servicios externos

#### 🔧 Anatomía de un Servicio

```typescript
// users.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { EmailService } from '../email/email.service';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private emailService: EmailService,
  ) {}

  async findAll(): Promise<User[]> {
    return this.usersRepository.find();
  }

  async findOne(id: number): Promise<User> {
    const user = await this.usersRepository.findOne({ where: { id } });
    
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    
    return user;
  }

  async create(createUserDto: CreateUserDto): Promise<User> {
    // Lógica de negocio
    const user = this.usersRepository.create(createUserDto);
    const savedUser = await this.usersRepository.save(user);
    
    // Comunicación con otros servicios
    await this.emailService.sendWelcomeEmail(savedUser.email);
    
    return savedUser;
  }

  async update(id: number, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.findOne(id);
    Object.assign(user, updateUserDto);
    return this.usersRepository.save(user);
  }

  async remove(id: number): Promise<void> {
    const user = await this.findOne(id);
    await this.usersRepository.remove(user);
  }
}
```

#### 💼 Responsabilidades de un Servicio

**1. Validación de Negocio**
```typescript
@Injectable()
export class OrdersService {
  async createOrder(userId: number, items: OrderItem[]): Promise<Order> {
    // Validar stock
    for (const item of items) {
      const product = await this.productsService.findOne(item.productId);
      if (product.stock < item.quantity) {
        throw new BadRequestException('Insufficient stock');
      }
    }
    
    // Validar saldo del usuario
    const user = await this.usersService.findOne(userId);
    const total = this.calculateTotal(items);
    if (user.balance < total) {
      throw new BadRequestException('Insufficient funds');
    }
    
    // Crear orden
    return this.ordersRepository.save({ userId, items, total });
  }
}
```

**2. Transformación de Datos**
```typescript
@Injectable()
export class ReportsService {
  async generateUserReport(userId: number): Promise<UserReport> {
    const user = await this.usersService.findOne(userId);
    const orders = await this.ordersService.findByUser(userId);
    
    // Transformar datos
    return {
      userName: user.name,
      totalOrders: orders.length,
      totalSpent: orders.reduce((sum, order) => sum + order.total, 0),
      averageOrderValue: this.calculateAverage(orders),
      lastOrderDate: orders[0]?.createdAt,
    };
  }
}
```

**3. Comunicación con Servicios Externos**
```typescript
@Injectable()
export class PaymentService {
  constructor(
    private httpService: HttpService,
    private configService: ConfigService,
  ) {}

  async processPayment(amount: number, token: string): Promise<Payment> {
    // Llamar a API externa (Stripe, PayPal, etc.)
    const apiKey = this.configService.get('PAYMENT_API_KEY');
    
    const response = await this.httpService.post(
      'https://api.payment-provider.com/charge',
      { amount, token },
      { headers: { Authorization: `Bearer ${apiKey}` } },
    ).toPromise();
    
    return response.data;
  }
}
```

**4. Caching y Optimización**
```typescript
@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
    private cacheManager: Cache,
  ) {}

  async findAll(): Promise<Product[]> {
    // Verificar cache
    const cached = await this.cacheManager.get<Product[]>('all_products');
    if (cached) {
      return cached;
    }
    
    // Si no hay cache, buscar en DB
    const products = await this.productsRepository.find();
    
    // Guardar en cache por 5 minutos
    await this.cacheManager.set('all_products', products, 300);
    
    return products;
  }
}
```

#### 🔄 Servicios que Usan Otros Servicios

```typescript
@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,      // Servicio 1
    private jwtService: JwtService,          // Servicio 2
    private emailService: EmailService,      // Servicio 3
  ) {}

  async login(email: string, password: string) {
    // Usa UsersService
    const user = await this.usersService.findByEmail(email);
    
    // Validación
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      throw new UnauthorizedException('Invalid credentials');
    }
    
    // Usa JwtService
    const token = this.jwtService.sign({ sub: user.id, email: user.email });
    
    // Usa EmailService
    await this.emailService.sendLoginNotification(user.email);
    
    return { token, user };
  }
}
```

#### ⚠️ Lo que NO debe hacer un servicio

```typescript
// ❌ MAL: Acceder a request/response directamente
@Injectable()
export class UsersService {
  create(req: Request) {  // ❌ No debe recibir Request
    const user = req.body;  // ❌ No debe manejar HTTP
    return this.usersRepository.save(user);
  }
}

// ✅ BIEN: Solo recibe DTOs
@Injectable()
export class UsersService {
  create(createUserDto: CreateUserDto) {  // ✅ Recibe DTO
    const user = this.usersRepository.create(createUserDto);
    return this.usersRepository.save(user);
  }
}
```

---

## 🧩 Estructura de Proyecto Profesional

```
src/
├── app.module.ts          # Módulo raíz
├── main.ts                # Entry point
│
├── users/                 # Feature module
│   ├── users.module.ts
│   ├── users.controller.ts
│   ├── users.service.ts
│   ├── dto/
│   │   └── create-user.dto.ts
│   └── entities/
│       └── user.entity.ts
│
├── auth/                  # Otro feature module
│   ├── auth.module.ts
│   ├── auth.controller.ts
│   └── auth.service.ts
│
└── common/                # Código compartido
    ├── filters/
    ├── guards/
    └── interceptors/
```

---

## 🔄 Flujo de una Request

```mermaid
sequenceDiagram
    participant Client
    participant Controller
    participant Service
    participant Database

    Client->>Controller: POST /users
    Controller->>Service: create(userData)
    Service->>Database: INSERT INTO users
    Database-->>Service: User created
    Service-->>Controller: Return user
    Controller-->>Client: 201 Created
```

---

## 📝 Ejemplo Completo: CRUD Básico

```typescript
// app.module.ts
import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';

@Module({
  imports: [UsersModule],  // Importa el módulo de usuarios
})
export class AppModule {}
```

```typescript
// main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(3000);
}
bootstrap();
```

---

## 💡 Pro Tips

### ✅ Separación de Responsabilidades
- **Controladores**: Solo manejan HTTP (request/response)
- **Servicios**: Contienen TODA la lógica de negocio
- **Módulos**: Organizan y encapsulan funcionalidades

### ✅ Un Módulo por Feature
No pongas todo en `app.module.ts`. Cada funcionalidad (users, products, auth) debe tener su módulo.

### ✅ Exporta Solo lo Necesario
Si un servicio no necesita ser usado fuera del módulo, NO lo exportes. Esto mantiene el encapsulamiento.

### ✅ Naming Convention Profesional
```
users.controller.ts   ← UsersController
users.service.ts      ← UsersService
users.module.ts       ← UsersModule
create-user.dto.ts    ← CreateUserDto
```

---

## 🎯 Conceptos Clave para Recordar

1. **Módulos** = Organizadores de código
2. **Controladores** = Manejo de rutas HTTP
3. **Servicios** = Lógica de negocio
4. **Separación de responsabilidades** = Código mantenible

---

[[00-Indice|← Volver al Índice]] | [[02-Inyeccion-Dependencias|Siguiente: Inyección de Dependencias →]]
