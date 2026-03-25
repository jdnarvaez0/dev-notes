# 03. Products Microservice

## 📚 Videos de esta Sección

| # | Video | Duración | Estado |
|---|-------|----------|--------|
| 1 | [[S4-L00-Introduccion\|Introducción y temas de Sección 4]] | 2:24 | ⬜ |
| 2 | [[S4-L01-Inicio-Products\|Inicio de microservicio \| Products]] | 7:05 | ⬜ |
| 3 | [[S4-L02-Entidad-DTOs\|Entidad y DTOs]] | 8:26 | ⬜ |
| 4 | [[S4-L03-Variables-Entorno\|Configurar variables de entorno]] | 7:21 | ⬜ |
| 5 | [[S4-L05-Prisma-SQLite\|Prisma \| SQLite]] | 9:37 | ⬜ |
| 6 | [[S4-L06-Insertar-Comprobar-BD\|Insertar y comprobar Base de Datos]] | 6:27 | ⬜ |
| 7 | [[S4-L07-Obtener-Paginar\|Obtener Productos y paginarlos]] | 6:46 | ⬜ |
| 8 | [[S4-L08-Paginacion-Prisma\|Paginar mediante Prisma]] | 7:04 | ⬜ |
| 9 | [[S4-L09-Producto-Por-ID\|Retornar producto por ID]] | 3:23 | ⬜ |
| 10 | [[S4-L10-Actualizar-Producto\|Actualizar producto]] | 6:15 | ⬜ |
| 11 | [[S4-L11-Eliminar-Producto\|Eliminar un producto]] | 4:16 | ⬜ |
| 12 | [[S4-L12-Eliminacion-Suave\|Eliminación suave \| No disponible]] | 5:44 | ⬜ |
| 13 | [[S4-L13-Microservicio-TCP\|Transformar a microservicio con TCP]] | 7:29 | ⬜ |
| 14 | [[S4-L14-Message-Patterns\|Message Patterns]] | 9:44 | ⬜ |
| 15 | [[S4-L15-GitHub-Organization\|GitHub Organization \| Repositorios]] | 8:44 | ⬜ |

---

## 🎯 Objetivos de esta Sección

Construir un microservicio completo para gestión de productos con:

- ✅ CRUD completo
- ✅ Base de datos SQLite con Prisma
- ✅ Paginación
- ✅ Soft delete (eliminación suave)
- ✅ Comunicación TCP

---

## 🏗️ Arquitectura del Microservicio

```mermaid
graph TB
    Gateway[Client Gateway] -->|TCP| Products[Products Microservice]
    Products -->|Prisma| SQLite[(SQLite)]
    
    style Gateway fill:#e3f2fd
    style Products fill:#e8f5e9
    style SQLite fill:#fff3e0
```

---

## 📁 Estructura del Proyecto

```
products-ms/
├── src/
│   ├── config/
│   │   └── envs.ts
│   ├── common/
│   ├── products/
│   │   ├── dto/
│   │   │   ├── create-product.dto.ts
│   │   │   └── update-product.dto.ts
│   │   ├── entities/
│   │   │   └── product.entity.ts
│   │   ├── products.controller.ts
│   │   ├── products.service.ts
│   │   └── products.module.ts
│   ├── app.module.ts
│   └── main.ts
├── prisma/
│   └── schema.prisma
└── .env
```

---

## 🔧 Tecnologías

| Tecnología | Uso |
|------------|-----|
| **NestJS** | Framework |
| **Prisma** | ORM |
| **SQLite** | Base de datos |
| **class-validator** | Validación DTOs |
| **class-transformer** | Transformación |

---

## 📋 Endpoints/Patterns

| Acción | Pattern | Descripción |
|--------|---------|-------------|
| `create` | `create_product` | Crear producto |
| `findAll` | `find_all_products` | Listar todos (con paginación) |
| `findOne` | `find_one_product` | Buscar por ID |
| `update` | `update_product` | Actualizar producto |
| `remove` | `delete_product` | Eliminar producto |
| `softRemove` | `soft_delete_product` | Eliminación suave |

---

## 🚀 Siguiente Sección

→ [[04-Client-Gateway/00-Indice|Ir a Sección 4: Client Gateway]]
