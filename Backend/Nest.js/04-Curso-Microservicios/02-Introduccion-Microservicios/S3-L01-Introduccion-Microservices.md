# S3/L01: Introducción a Microservices

- **Duración:** 8:19
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=-j37CiBQRkQ)

---

## 📋 Resumen

Explicación detallada de qué son los microservicios, su historia y cómo difieren de la arquitectura monolítica.

---

## 🧠 Conceptos Clave

### ¿Qué es un Microservicio?

> Un enfoque arquitectónico donde una aplicación se compone de **pequeños servicios independientes** que se comunican entre sí mediante protocolos ligeros.

### Historia
- Surgió como evolución de SOA (Service Oriented Architecture)
- Popularizado por Netflix, Amazon, Uber
- Responde a necesidades de escalabilidad y agilidad

### Arquitectura Monolítica vs Microservicios

```
┌─────────────────────────────────────┐
│           MONOLITO                  │
├─────────────────────────────────────┤
│  UI │ Business Logic │ Data Access │
├─────────────────────────────────────┤
│         ÚNICA BASE DE DATOS         │
└─────────────────────────────────────┘

┌─────────┐  ┌─────────┐  ┌─────────┐
│ Servicio│  │ Servicio│  │ Servicio│
│   A     │  │   B     │  │   C     │
├─────────┤  ├─────────┤  ├─────────┤
│  DB A   │  │  DB B   │  │  DB C   │
└─────────┘  └─────────┘  └─────────┘
   MICROSERVICIOS
```

---

## 🎯 Cuándo Usar Microservicios

### ✅ Casos de Uso Ideales
- Aplicaciones grandes y complejas
- Equipos múltiples trabajando en paralelo
- Necesidad de escalar componentes específicos
- Diferentes tecnologías por componente

### ❌ Cuándo NO Usarlos
- Proyectos pequeños/simples
- Equipos pequeños
- MVP o prototipos rápidos
- Presupuesto limitado

---

## 💡 Ejemplo Práctico

**E-commerce:**
- `User Service` → Gestión de usuarios
- `Product Service` → Catálogo de productos
- `Order Service` → Procesamiento de órdenes
- `Payment Service` → Pagos
- `Notification Service` → Emails/SMS

---

## 📝 Notas Personales

```
Escribe aquí tus propias notas y reflexiones...
```

---

## 🔗 Recursos Adicionales

- [Microservices.io](https://microservices.io/)
- [The Twelve-Factor App](https://12factor.net/)

---

## ✅ Checklist

- [x] Entender concepto de microservicio
- [x] Diferenciar de monolitos
- [x] Identificar casos de uso
- [ ] Continuar con L02: Características
