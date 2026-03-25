# 00. Introducción

## 🎬 Video 1: NestJS + Microservicios - Video Promocional

- **Duración:** 2:38
- **URL:** [Ver en YouTube](https://www.youtube.com/watch?v=rtj0-mv6zJY)

---

## 📋 Resumen

Video introductorio que presenta el curso completo de **NestJS + Microservicios**. El instructor Fernando Herrera explica:

- Qué se construirá en el curso
- Arquitectura del proyecto final
- Tecnologías que se utilizarán
- Estructura de microservicios

---

## 🏗️ Arquitectura del Proyecto

```mermaid
graph TB
    Client[Cliente/Postman] --> Gateway[Client Gateway]
    Gateway --> Products[Products Microservice<br/>SQLite + Prisma]
    Gateway --> Orders[Orders Microservice<br/>PostgreSQL + Prisma]
    
    style Gateway fill:#e3f2fd
    style Products fill:#e8f5e9
    style Orders fill:#fff3e0
```

---

## 🎯 Lo que Construiremos

1. **Products Microservice**
   - CRUD completo de productos
   - Base de datos SQLite
   - Comunicación TCP

2. **Orders Microservice**
   - Gestión de órdenes
   - Base de datos PostgreSQL
   - Estados de órdenes

3. **Client Gateway**
   - Punto de entrada único
   - Enrutamiento a microservicios
   - Manejo de errores

---

## 🔗 Recursos

- 📄 [Cheat Sheet](https://devtalles.com/files/nest-cheatsheet.pdf)
- 📊 [Slides](https://devtalles.com/files/presentations/nest/microservicios.pdf)

---

## 📝 Notas

> [!info] Nota
> Este es solo el video introductorio. Las instalaciones comienzan en la siguiente sección.

---

## ✅ Checklist

- [x] Ver video promocional
- [ ] Entender la arquitectura propuesta
- [ ] Descargar recursos
- [ ] Continuar a Instalaciones
