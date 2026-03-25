# S4/L01: Inicio de Microservicio | Products

- **Duración:** 7:05
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=nVFLllRL8fM)

---

## 📋 Resumen

Creación del proyecto base para el microservicio de productos.

---

## 🚀 Crear el Proyecto

```bash
# Crear proyecto Nest
cd workspace  # tu carpeta de trabajo
nest new products-ms

# Seleccionar npm/yarn/pnpm
```

## 📦 Instalar Dependencias

```bash
cd products-ms

# NestJS Microservices
npm install @nestjs/microservices

# Configuración
npm install @nestjs/config

# Validación
npm install class-validator class-transformer

# UUID
npm install uuid
npm install -D @types/uuid
```

## 📁 Estructura Inicial

```
products-ms/
├── src/
│   ├── app.module.ts
│   ├── main.ts
│   └── config/
│       └── envs.ts
├── .env
└── package.json
```

## 🔧 Configuración Inicial

### `src/config/envs.ts`
```typescript
export const envs = {
  port: process.env.PORT || 3001,
};
```

### `.env`
```
PORT=3001
```

---

## ✅ Checklist

- [x] Crear proyecto Nest
- [x] Instalar dependencias
- [x] Configurar estructura base
- [ ] Continuar con L02: Entidad y DTOs
