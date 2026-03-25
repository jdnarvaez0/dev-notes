# 04. Client Gateway

## 📚 Videos de esta Sección

| # | Video | Duración | Estado |
|---|-------|----------|--------|
| 1 | [[S5-L00-Introduccion\|Introducción y temas de sección 5]] | 2:22 | ⬜ |
| 2 | [[S5-L01-Inicio-Gateway\|Inicio de proyecto \| ClientGateway]] | 3:49 | ⬜ |
| 3 | [[S5-L02-Rutas-Variables\|Rutas y Variables de entorno]] | 10:03 | ⬜ |
| 4 | [[S5-L03-Products-Gateway\|Products Microservice y Gateway]] | 10:53 | ⬜ |
| 5 | [[S5-L04-Obtener-Productos\|Obtener todos los productos]] | 5:08 | ⬜ |
| 6 | [[S5-L05-Paginar-Payload\|Paginar resultados y enviar payload]] | 4:52 | ⬜ |
| 7 | [[S5-L06-Manejo-Excepciones\|Manejo de excepciones]] | 8:26 | ⬜ |
| 8 | [[S5-L07-Exception-Filter\|Microservice Exception Filter]] | 8:08 | ⬜ |
| 9 | [[S5-L08-RpcCustomException\|Implementar RpcCustomExceptionFilter]] | 10:22 | ⬜ |
| 10 | [[S5-L09-Metodos-Faltantes\|Implementar métodos faltantes]] | 10:34 | ⬜ |

---

## 🎯 Objetivos de esta Sección

Construir un API Gateway que:

- ✅ Reciba peticiones HTTP REST
- ✅ Comunique con microservicios vía TCP
- ✅ Maneje errores de microservicios
- ✅ Implemente Exception Filters personalizados

---

## 🏗️ Arquitectura

```mermaid
graph TB
    Client[Cliente/Postman] -->|HTTP| Gateway[Client Gateway<br/>:3000]
    Gateway -->|TCP| Products[Products MS<br/>:3001]
    Gateway -->|TCP| Orders[Orders MS<br/>:3002]
    
    style Gateway fill:#e3f2fd
    style Products fill:#e8f5e9
    style Orders fill:#fff3e0
```

---

## 📁 Estructura del Proyecto

```
client-gateway/
├── src/
│   ├── config/
│   │   └── envs.ts
│   ├── common/
│   │   ├── dto/
│   │   ├── exceptions/
│   │   └── filters/
│   ├── products/
│   │   ├── products.controller.ts
│   │   └── products.module.ts
│   ├── app.module.ts
│   └── main.ts
└── .env
```

---

## 🔧 Tecnologías

| Tecnología | Uso |
|------------|-----|
| **NestJS** | Framework |
| **@nestjs/microservices** | Cliente TCP |
| **@nestjs/config** | Variables de entorno |
| **class-validator** | Validación |

---

## 📋 Patrones Implementados

| Método HTTP | Endpoint | Microservicio | Pattern |
|-------------|----------|---------------|---------|
| GET | `/products` | products-ms | `find_all` |
| GET | `/products/:id` | products-ms | `find_one` |
| POST | `/products` | products-ms | `create` |
| PATCH | `/products/:id` | products-ms | `update` |
| DELETE | `/products/:id` | products-ms | `delete` |

---

## 🚀 Siguiente Sección

→ [[05-Orders-Microservice/00-Indice|Ir a Sección 5: Orders Microservice]]
