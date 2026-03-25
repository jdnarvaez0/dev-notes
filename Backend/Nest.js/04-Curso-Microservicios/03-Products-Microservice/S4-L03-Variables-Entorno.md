# S4/L03: Configurar Variables de Entorno

- **Duración:** 7:21
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=q4WAnumUO3M)

---

## 📋 Resumen

Configuración de variables de entorno usando `@nestjs/config` y validación con `joi`.

---

## 📦 Instalación

```bash
npm install @nestjs/config joi
```

---

## 🔧 Configuración de Joi

### `src/config/envs.ts`
```typescript
import 'dotenv/config';
import * as joi from 'joi';

interface EnvVars {
  PORT: number;
  DATABASE_URL: string;
}

const envsSchema = joi.object({
  PORT: joi.number().required(),
  DATABASE_URL: joi.string().required(),
})
.unknown(true);

const { error, value } = envsSchema.validate(process.env);

if (error) {
  throw new Error(`Config validation error: ${error.message}`);
}

const envVars: EnvVars = value;

export const envs = {
  port: envVars.PORT,
  databaseUrl: envVars.DATABASE_URL,
};
```

---

## 📁 Archivo .env

```
PORT=3001
DATABASE_URL="file:./dev.db"
```

---

## 🔌 Uso en AppModule

### `src/app.module.ts`
```typescript
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    // ... otros módulos
  ],
})
export class AppModule {}
```

---

## 📝 Beneficios de Joi

- ✅ Validación de tipos
- ✅ Valores requeridos explícitos
- ✅ Mensajes de error claros
- ✅ Valores por defecto

---

## ✅ Checklist

- [x] Instalar @nestjs/config y joi
- [x] Crear esquema de validación
- [x] Configurar ConfigModule
- [x] Validar variables de entorno
- [ ] Continuar con L05: Prisma + SQLite
