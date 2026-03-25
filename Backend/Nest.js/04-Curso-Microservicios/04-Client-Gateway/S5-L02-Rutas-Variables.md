# S5/L02: Rutas y Variables de Entorno

- **Duración:** 10:03
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=OEup566E4ts)

---

## 📋 Resumen

Configuración de variables de entorno para conectar con microservicios.

---

## 📦 Variables de Entorno

### `.env`
```
PORT=3000

PRODUCTS_MICROSERVICE_HOST=localhost
PRODUCTS_MICROSERVICE_PORT=3001
```

---

## 🔧 Configuración con Joi

### `src/config/envs.ts`
```typescript
import 'dotenv/config';
import * as joi from 'joi';

interface EnvVars {
  PORT: number;
  PRODUCTS_MICROSERVICE_HOST: string;
  PRODUCTS_MICROSERVICE_PORT: number;
}

const envsSchema = joi.object({
  PORT: joi.number().required(),
  PRODUCTS_MICROSERVICE_HOST: joi.string().required(),
  PRODUCTS_MICROSERVICE_PORT: joi.number().required(),
})
.unknown(true);

const { error, value } = envsSchema.validate(process.env);
if (error) throw new Error(`Config validation: ${error.message}`);

const envVars: EnvVars = value;

export const envs = {
  port: envVars.PORT,
  productsMicroservice: {
    host: envVars.PRODUCTS_MICROSERVICE_HOST,
    port: envVars.PRODUCTS_MICROSERVICE_PORT,
  },
};
```

---

## 📝 Notas

- Mantener configuración de microservicios agrupada
- Usar Joi para validación estricta
- Documentar todas las variables requeridas

---

## ✅ Checklist

- [x] Crear archivo .env
- [x] Configurar validación con Joi
- [x] Definir host y puerto de microservicios
- [ ] Continuar con L03: Products y Gateway
