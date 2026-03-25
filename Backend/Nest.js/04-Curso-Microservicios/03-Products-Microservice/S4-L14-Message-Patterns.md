# S4/L14: Message Patterns

- **Duración:** 9:44
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=io7bU8pkJ1s)

---

## 📋 Resumen

Explicación detallada de los Message Patterns en NestJS microservicios, cómo funcionan y cómo implementarlos correctamente.

---

## 🎯 ¿Qué son los Message Patterns?

Los **Message Patterns** son identificadores que permiten a los microservicios:
- Definir qué acciones pueden ejecutar
- Enrutar mensajes entrantes al handler correcto
- Comunicarse mediante comandos y eventos

```
Cliente -> Pattern: { cmd: 'create_product' } -> Handler
```

---

## 🔧 Decoradores Principales

### @MessagePattern()
Usado para comunicación **request/response** (sincrónica).

```typescript
@MessagePattern({ cmd: 'find_all' })
findAll(@Payload() paginationDto: PaginationDto) {
  return this.productsService.findAll(paginationDto);
}
```

### @EventPattern()
Usado para comunicación **event-driven** (asincrónica).

```typescript
@EventPattern('order_created')
handleOrderCreated(@Payload() data: OrderCreatedEvent) {
  // Procesar evento sin retornar respuesta
  this.analyticsService.trackOrder(data);
}
```

---

## 📦 Estructura de un Pattern

### Object Pattern (Recomendado)
```typescript
@MessagePattern({ cmd: 'create_product' })
// Permite extensibilidad y claridad
```

### String Pattern
```typescript
@MessagePattern('create_product')
// Simple pero menos flexible
```

---

## 🔄 Ciclo de Vida

```
┌─────────────┐     Pattern      ┌─────────────┐
│   Cliente   │  ─────────────>  │  Handler    │
│  (send)     │   { cmd: 'x' }   │  (receive)  │
└─────────────┘                  └─────────────┘
       ^                                │
       │         Respuesta              │
       └────────────────────────────────┘
```

---

## 🎯 Ejemplos de Patterns en el Curso

| Acción | Pattern | Tipo |
|--------|---------|------|
| Crear | `{ cmd: 'create' }` | MessagePattern |
| Listar | `{ cmd: 'find_all' }` | MessagePattern |
| Buscar | `{ cmd: 'find_one' }` | MessagePattern |
| Actualizar | `{ cmd: 'update' }` | MessagePattern |
| Eliminar | `{ cmd: 'delete' }` | MessagePattern |

---

## 📝 Best Practices

### 1. Usar Objetos en lugar de Strings
```typescript
// ✅ Bueno
@MessagePattern({ cmd: 'create_product' })

// ❌ Evitar
@MessagePattern('create_product')
```

### 2. Nombres Descriptivos
```typescript
// ✅ Bueno
{ cmd: 'find_products_by_category' }

// ❌ Evitar
{ cmd: 'get' }
```

### 3. Versionar cuando sea necesario
```typescript
{ cmd: 'create_product', version: 1 }
```

---

## 🎮 Uso del Cliente

### Enviar mensajes desde Gateway
```typescript
// Con send() - espera respuesta
return this.productsClient
  .send({ cmd: 'find_all' }, paginationDto);

// Con emit() - fire and forget
this.productsClient
  .emit('product_viewed', { productId });
```

---

## 📊 Diferencias: send() vs emit()

| Característica | send() | emit() |
|----------------|--------|--------|
| Respuesta | Sí | No |
| Patrón | @MessagePattern | @EventPattern |
| Uso | Queries/Commands | Eventos |
| Espera | Bloquea | No bloquea |

---

## 📝 Notas Personales

```
Escribe aquí tus propias notas...
```

---

## ✅ Checklist

- [x] Entender qué son los Message Patterns
- [x] Diferenciar @MessagePattern vs @EventPattern
- [x] Saber usar send() vs emit()
- [x] Aplicar mejores prácticas
- [ ] Continuar con L15: GitHub Organization
