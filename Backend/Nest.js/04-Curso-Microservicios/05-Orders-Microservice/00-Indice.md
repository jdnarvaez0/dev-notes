# 05. Orders Microservice

## 📚 Videos de esta Sección

| # | Video | Duración | Estado |
|---|-------|----------|--------|
| 1 | [[S6-L00-Introduccion\|Introducción y temas de Sección 6]] | 1:29 | ⬜ |
| 2 | [[S6-L01-Inicio-Orders\|Inicia proyecto \| Orders Microservice]] | 6:33 | ⬜ |
| 3 | [[S6-L02-Configurar-Orders\|Configurar OrdersMicroservice]] | 5:53 | ⬜ |
| 4 | [[S6-L03-Conectar-Gateway\|Conecta Gateway y OrdersMicroservice]] | 9:23 | ⬜ |
| 5 | [[S6-L04-Docker-PostgreSQL\|Docker \| Levantar PostgreSQL]] | 9:13 | ⬜ |
| 6 | [[S6-L05-Prisma-Modelo\|Prisma \| Modelo y conexión]] | 9:18 | ⬜ |
| 7 | [[S6-L06-Crear-Orden\|Crear una nueva Orden]] | 11:53 | ⬜ |
| 8 | [[S6-L07-Guardar-Orden\|Guardar orden en base de datos]] | 3:05 | ⬜ |
| 9 | [[S6-L08-Obtener-Orden\|Obtener orden por ID]] | 5:45 | ⬜ |
| 10 | [[S6-L09-Paginacion-Filtro\|Paginación y filtro]] | 9:52 | ⬜ |
| 11 | [[S6-L10-Paginacion-Alternativa\|Paginación y filtro alternativo]] | 7:05 | ⬜ |
| 12 | [[S6-L11-Cambiar-Estado\|Cambiar estado de la orden]] | 9:33 | ⬜ |

---

## 🎯 Objetivos de esta Sección

Construir el microservicio de órdenes con:

- ✅ PostgreSQL como base de datos
- ✅ Docker para contenerizar BD
- ✅ Relaciones entre órdenes y items
- ✅ Estados de orden (PENDING, DELIVERED, CANCELLED)
- ✅ Paginación y filtros
- ✅ Integración con Products MS

---

## 🏗️ Arquitectura

```mermaid
graph TB
    Gateway[Client Gateway] -->|TCP| Orders[Orders MS<br/>:3002]
    Orders -->|Prisma| Postgres[(PostgreSQL)]
    Orders -.->|Consulta| Products[Products MS<br/>:3001]
    
    style Gateway fill:#e3f2fd
    style Orders fill:#f3e5f5
    style Postgres fill:#fce4ec
    style Products fill:#e8f5e9
```

---

## 📁 Estructura del Proyecto

```
orders-ms/
├── src/
│   ├── config/
│   ├── orders/
│   │   ├── dto/
│   │   ├── entities/
│   │   ├── orders.controller.ts
│   │   └── orders.service.ts
│   └── main.ts
├── prisma/
└── docker-compose.yml
```

---

## 🔧 Tecnologías

| Tecnología | Uso |
|------------|-----|
| **NestJS** | Framework |
| **Prisma** | ORM |
| **PostgreSQL** | Base de datos |
| **Docker** | Contenerización |
| **TCP** | Comunicación |

---

## 📋 Estados de Orden

```typescript
enum OrderStatus {
  PENDING = 'PENDING',       // Pendiente
  DELIVERED = 'DELIVERED',   // Entregada
  CANCELLED = 'CANCELLED',   // Cancelada
}
```

---

## 🔗 Relación de Datos

```
Order {
  id: string
  totalAmount: number
  totalItems: number
  status: OrderStatus
  paid: boolean
  paidAt: Date?
  createdAt: Date
  updatedAt: Date
}

OrderItem {
  id: string
  productId: string
  quantity: number
  price: number
  orderId: string
}
```
