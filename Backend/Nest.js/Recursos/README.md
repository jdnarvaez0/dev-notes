# 📦 Recursos

Material complementario, herramientas y referencias útiles para NestJS.

---

## 📚 Documentación Oficial

- [NestJS Docs](https://docs.nestjs.com) - Documentación oficial
- [NestJS CLI](https://docs.nestjs.com/cli/overview) - Comandos CLI
- [NestJS Recipes](https://docs.nestjs.com/recipes/sql-typeorm) - Recetas oficiales
- [NestJS Discord](https://discord.gg/nestjs) - Comunidad oficial

---

## 🛠️ Herramientas Esenciales

### CLI y Generadores
- `nest new` - Crear nuevo proyecto
- `nest generate` - Generar módulos, controllers, services
- [Nest CLI Cheatsheet](https://docs.nestjs.com/cli/usages)

### Base de Datos
- [TypeORM](https://typeorm.io) - ORM para SQL
- [Prisma](https://www.prisma.io) - ORM moderno
- [Mongoose](https://mongoosejs.com) - ODM para MongoDB

### Validación
- [class-validator](https://github.com/typestack/class-validator) - Validación con decorators
- [class-transformer](https://github.com/typestack/class-transformer) - Transformación de objetos
- [joi](https://joi.dev) - Validación de schemas

### Testing
- [Jest](https://jestjs.io) - Testing framework
- [Supertest](https://github.com/visionmedia/supertest) - E2E testing
- [Test Coverage](https://jestjs.io/docs/configuration#collectcoverage-boolean) - Cobertura de tests

### Documentación API
- [Swagger/OpenAPI](https://docs.nestjs.com/openapi/introduction) - Documentación automática
- [Compodoc](https://compodoc.app) - Documentación de código
- [Postman](https://www.postman.com) - Testing de APIs

### Autenticación
- [@nestjs/passport](https://docs.nestjs.com/security/authentication) - Estrategias de auth
- [@nestjs/jwt](https://docs.nestjs.com/security/authentication#jwt-functionality) - JWT tokens
- [bcrypt](https://www.npmjs.com/package/bcrypt) - Hashing de passwords

---

## 📖 Librerías Útiles

### Performance
- [@nestjs/cache-manager](https://docs.nestjs.com/techniques/caching) - Caching
- [@nestjs/throttler](https://docs.nestjs.com/security/rate-limiting) - Rate limiting
- [compression](https://www.npmjs.com/package/compression) - Compresión HTTP

### Logging
- [@nestjs/logger](https://docs.nestjs.com/techniques/logger) - Logger built-in
- [winston](https://github.com/winstonjs/winston) - Logger avanzado
- [pino](https://getpino.io) - Logger ultra-rápido

### Validación y Transformación
- [nestjs/mapped-types](https://docs.nestjs.com/openapi/mapped-types) - PartialType, OmitType, etc.
- [nestjs/config](https://docs.nestjs.com/techniques/configuration) - Variables de entorno

### Utilidades
- [uuid](https://www.npmjs.com/package/uuid) - Generación de UUIDs
- [date-fns](https://date-fns.org) - Manejo de fechas
- [lodash](https://lodash.com) - Utilidades JS

---

## 🎓 Cursos y Tutoriales

### Gratuitos
- [NestJS Crash Course - YouTube](https://www.youtube.com/results?search_query=nestjs+crash+course)
- [NestJS Official Course](https://courses.nestjs.com) - Curso oficial gratuito
- [FreeCodeCamp - NestJS](https://www.freecodecamp.org/news/search/?query=nestjs)

### De Pago
- [Udemy - NestJS Zero to Hero](https://www.udemy.com/course/nestjs-zero-to-hero/)
- [Pluralsight - NestJS Fundamentals](https://www.pluralsight.com/paths/nestjs)
- [Frontend Masters](https://frontendmasters.com)

---

## 📝 Cheat Sheets

### Decorators Comunes

```typescript
// Controladores
@Controller('users')
@Get(), @Post(), @Put(), @Delete(), @Patch()
@Param('id'), @Body(), @Query(), @Headers()

// Providers
@Injectable()
@Optional(), @Inject('TOKEN')

// Guards, Pipes, Interceptors
@UseGuards(AuthGuard)
@UsePipes(ValidationPipe)
@UseInterceptors(LoggingInterceptor)
@UseFilters(HttpExceptionFilter)

// Validación
@IsString(), @IsEmail(), @IsInt()
@MinLength(n), @MaxLength(n)
@Min(n), @Max(n)
@IsOptional(), @IsEnum(MyEnum)
```

### Comandos CLI Útiles

```bash
# Crear proyecto
nest new my-project

# Generar recursos
nest g module users
nest g controller users
nest g service users
nest g resource users  # Genera todo junto

# Generar otros
nest g guard auth
nest g interceptor logging
nest g pipe validation
nest g filter http-exception

# Desarrollo
npm run start:dev
npm run test
npm run test:watch
npm run test:cov
```

---

## 🔗 Repositorios Útiles

- [Awesome NestJS](https://github.com/nestjs/awesome-nestjs) - Lista curada de recursos
- [NestJS Samples](https://github.com/nestjs/nest/tree/master/sample) - Ejemplos oficiales
- [Real World Example](https://github.com/lujakob/nestjs-realworld-example-app) - App completa

---

## 🌟 Proyectos Open Source para Estudiar

1. [Amplication](https://github.com/amplication/amplication) - Generador de apps
2. [Ever](https://github.com/ever-co/ever) - Plataforma e-commerce
3. [Notion Clone](https://github.com/konstantinmuenster/notion-clone) - Clon de Notion

---

[[../README|← Volver al inicio]]
