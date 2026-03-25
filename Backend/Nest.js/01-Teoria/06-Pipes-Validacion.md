# 06 - Pipes y Validación de Datos

> **Concepto Clave**: Los Pipes transforman y validan datos **antes** de que lleguen al handler. Son esenciales para DTOs robustos y validación automática.

---

## 🔄 Posición en el Pipeline

```mermaid
graph LR
    A[Request] --> B[Middleware]
    B --> C[Guards]
    C --> D[Interceptors Before]
    D --> E{Pipes}
    E -->|Valid| F[Controller Handler]
    E -->|Invalid| G[400 Bad Request]
    
    style E fill:#F39C12
    style G fill:#E74C3C
```

Los Pipes se ejecutan **justo antes** del handler, validando y transformando los argumentos.

---

## 🛠️ Pipes Built-in de NestJS

NestJS incluye varios pipes listos para usar:

```typescript
import {
  ValidationPipe,      // Validación con class-validator
  ParseIntPipe,        // Transforma string → number
  ParseBoolPipe,       // Transforma string → boolean
  ParseArrayPipe,      // Transforma string → array
  ParseUUIDPipe,       // Valida UUID
  ParseEnumPipe,       // Valida enum
  DefaultValuePipe,    // Valor por defecto si undefined
  ParseFilePipe,       // Valida archivos
} from '@nestjs/common';
```

---

## 📝 Uso de Pipes Built-in

### 1. ParseIntPipe (Transformación Simple)

```typescript
@Get(':id')
findOne(@Param('id', ParseIntPipe) id: number) {
  // Si id no es un número válido → 400 Bad Request
  console.log(typeof id);  // 'number'
  return this.usersService.findOne(id);
}
```

**Sin pipe**: `id` es string `"123"`  
**Con pipe**: `id` es number `123`

### 2. ParseUUIDPipe (Validación)

```typescript
@Get(':id')
findOne(@Param('id', ParseUUIDPipe) id: string) {
  // Solo acepta UUIDs válidos: "550e8400-e29b-41d4-a716-446655440000"
  return this.usersService.findOne(id);
}
```

### 3. ParseEnumPipe (Enum Validation)

```typescript
enum OrderStatus {
  PENDING = 'pending',
  SHIPPED = 'shipped',
  DELIVERED = 'delivered',
}

@Get('orders')
findOrders(
  @Query('status', new ParseEnumPipe(OrderStatus)) status: OrderStatus,
) {
  // Solo acepta: 'pending', 'shipped', 'delivered'
  return this.ordersService.findByStatus(status);
}
```

### 4. DefaultValuePipe (Valores por Defecto)

```typescript
@Get()
findAll(
  @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
  @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
) {
  // Si no se proveen, page=1 y limit=10
  return this.usersService.findAll(page, limit);
}
```

---

## 🎯 ValidationPipe: El Más Importante

`ValidationPipe` + `class-validator` = validación automática de DTOs.

### Setup Inicial

```bash
npm install class-validator class-transformer
```

### Global ValidationPipe (Recomendado)

```typescript
// main.ts
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,           // Elimina propiedades no definidas en DTO
    forbidNonWhitelisted: true, // Lanza error si hay propiedades extra
    transform: true,            // Transforma tipos automáticamente
    transformOptions: {
      enableImplicitConversion: true,  // Convierte tipos básicos
    },
  }));
  
  await app.listen(3000);
}
```

---

## 📦 DTOs con class-validator

### Ejemplo Completo: CreateUserDto

```typescript
// create-user.dto.ts
import {
  IsString,
  IsEmail,
  IsInt,
  IsOptional,
  MinLength,
  MaxLength,
  Min,
  Max,
  IsEnum,
  IsUrl,
  Matches,
  ValidateNested,
  IsArray,
  ArrayMinSize,
} from 'class-validator';
import { Type } from 'class-transformer';

export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
}

export class AddressDto {
  @IsString()
  street: string;

  @IsString()
  city: string;

  @IsString()
  @Matches(/^\d{5}$/, { message: 'ZIP code must be 5 digits' })
  zipCode: string;
}

export class CreateUserDto {
  @IsString()
  @MinLength(3, { message: 'Name must be at least 3 characters' })
  @MaxLength(50, { message: 'Name cannot exceed 50 characters' })
  name: string;

  @IsEmail({}, { message: 'Invalid email format' })
  email: string;

  @IsString()
  @MinLength(8, { message: 'Password must be at least 8 characters' })
  @Matches(/^(?=.*[A-Za-z])(?=.*\d)/, {
    message: 'Password must contain letters and numbers',
  })
  password: string;

  @IsInt()
  @Min(18, { message: 'Must be at least 18 years old' })
  @Max(120, { message: 'Age cannot exceed 120' })
  age: number;

  @IsEnum(UserRole, { message: 'Role must be either admin or user' })
  role: UserRole;

  @IsOptional()  // Campo opcional
  @IsUrl({}, { message: 'Invalid website URL' })
  website?: string;

  @ValidateNested()  // Valida objeto anidado
  @Type(() => AddressDto)
  address: AddressDto;

  @IsArray()
  @ArrayMinSize(1, { message: 'At least one hobby is required' })
  @IsString({ each: true })
  hobbies: string[];
}
```

### Uso en el Controlador

```typescript
@Controller('users')
export class UsersController {
  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    // ValidationPipe automáticamente valida createUserDto
    // Si falla, lanza BadRequestException con detalles
    return this.usersService.create(createUserDto);
  }
}
```

### Request Inválido (ejemplo):

```json
{
  "name": "Jo",
  "email": "invalid-email",
  "password": "weak",
  "age": 15,
  "role": "superadmin",
  "address": {
    "street": "Main St",
    "city": "NYC",
    "zipCode": "abc"
  },
  "hobbies": []
}
```

### Response de Error (automática):

```json
{
  "statusCode": 400,
  "message": [
    "Name must be at least 3 characters",
    "Invalid email format",
    "Password must be at least 8 characters",
    "Password must contain letters and numbers",
    "Must be at least 18 years old",
    "Role must be either admin or user",
    "ZIP code must be 5 digits",
    "At least one hobby is required"
  ],
  "error": "Bad Request"
}
```

---

## 🔧 Decorators de class-validator Más Usados

```mermaid
mindmap
  root((class-validator))
    Strings
      IsString
      MinLength
      MaxLength
      Matches
      IsEmail
      IsUrl
    Numbers
      IsInt
      IsNumber
      Min
      Max
      IsPositive
    Booleans
      IsBoolean
    Arrays
      IsArray
      ArrayMinSize
      ArrayMaxSize
    Objects
      IsObject
      ValidateNested
    Dates
      IsDate
      MinDate
      MaxDate
    Enums
      IsEnum
    Opcionales
      IsOptional
      IsNotEmpty
```

### Tabla de Referencia Rápida

| Decorator | Uso |
|-----------|-----|
| `@IsString()` | Valida string |
| `@IsInt()` / `@IsNumber()` | Valida número |
| `@IsEmail()` | Valida email |
| `@IsEnum(MyEnum)` | Valida enum |
| `@IsOptional()` | Campo opcional |
| `@MinLength(n)` | Longitud mínima |
| `@Min(n)` / `@Max(n)` | Valor mínimo/máximo |
| `@Matches(/regex/)` | Validación con regex |
| `@ValidateNested()` | Valida objetos anidados |
| `@IsArray()` | Valida array |
| `@ArrayMinSize(n)` | Tamaño mínimo de array |

---

## 🎨 Custom Pipes

Cuando los built-in no son suficientes:

```typescript
import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class ParseJsonPipe implements PipeTransform {
  transform(value: string) {
    try {
      return JSON.parse(value);
    } catch (error) {
      throw new BadRequestException('Invalid JSON format');
    }
  }
}
```

**Uso**:

```typescript
@Get('config')
getConfig(@Query('data', ParseJsonPipe) data: any) {
  return data;
}

// GET /config?data={"key":"value"}
```

### Custom Validation Pipe para Files

```typescript
@Injectable()
export class ImageValidationPipe implements PipeTransform {
  transform(file: Express.Multer.File) {
    const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/webp'];
    const maxSize = 5 * 1024 * 1024;  // 5MB

    if (!allowedMimeTypes.includes(file.mimetype)) {
      throw new BadRequestException('Only JPEG, PNG, and WebP images are allowed');
    }

    if (file.size > maxSize) {
      throw new BadRequestException('File size cannot exceed 5MB');
    }

    return file;
  }
}
```

```typescript
@Post('upload')
@UseInterceptors(FileInterceptor('file'))
uploadFile(@UploadedFile(ImageValidationPipe) file: Express.Multer.File) {
  return { filename: file.filename };
}
```

---

## 🔍 Validación Condicional

### Validar Solo si Otro Campo Existe

```typescript
import { ValidateIf } from 'class-validator';

export class UpdateUserDto {
  @IsOptional()
  @IsEmail()
  email?: string;

  @ValidateIf(o => o.email !== undefined)  // Solo valida si email está presente
  @IsString()
  @MinLength(6)
  emailConfirmation?: string;
}
```

### Validación Custom con @Validate

```typescript
import { ValidatorConstraint, ValidatorConstraintInterface, ValidationArguments, Validate } from 'class-validator';

@ValidatorConstraint({ name: 'isStrongPassword', async: false })
class IsStrongPasswordConstraint implements ValidatorConstraintInterface {
  validate(password: string, args: ValidationArguments) {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password);
  }

  defaultMessage(args: ValidationArguments) {
    return 'Password must contain uppercase, lowercase, number, and special character';
  }
}

export class CreateUserDto {
  @Validate(IsStrongPasswordConstraint)
  password: string;
}
```

---

## 💡 Pro Tips

### ✅ Reutiliza DTOs con PartialType

```typescript
import { PartialType } from '@nestjs/mapped-types';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  // Todos los campos de CreateUserDto ahora son opcionales
}
```

### ✅ Omite Campos con OmitType

```typescript
import { OmitType } from '@nestjs/mapped-types';

export class CreateUserDto {
  name: string;
  email: string;
  password: string;
}

export class UserResponseDto extends OmitType(CreateUserDto, ['password'] as const) {
  // Solo name y email
}
```

### ✅ Combina DTOs con IntersectionType

```typescript
import { IntersectionType } from '@nestjs/mapped-types';

export class UserDto extends IntersectionType(
  CreateUserDto,
  TimestampsDto,
) {
  // Combina todos los campos
}
```

### ✅ ValidationPipe por Endpoint

Si no quieres global:

```typescript
@Post()
@UsePipes(new ValidationPipe({ transform: true }))
create(@Body() dto: CreateUserDto) {}
```

### ✅ Custom Error Messages

```typescript
app.useGlobalPipes(new ValidationPipe({
  exceptionFactory: (errors) => {
    const messages = errors.map(error => ({
      field: error.property,
      errors: Object.values(error.constraints || {}),
    }));
    return new BadRequestException({ errors: messages });
  },
}));
```

---

## 🎯 Conceptos Clave para Recordar

1. **Pipes transforman y validan** antes del handler
2. **ValidationPipe + class-validator** = validación automática
3. **DTOs con decorators** definen reglas de validación
4. **whitelist: true** elimina propiedades no deseadas
5. **@IsOptional()** para campos opcionales
6. **PartialType, OmitType** para reutilizar DTOs
7. **Custom pipes** para lógica de validación específica

---

[[05-Interceptors|← Anterior: Interceptors]] | [[00-Indice|Índice]] | [[07-Manejo-Errores|Siguiente: Manejo de Errores →]]
