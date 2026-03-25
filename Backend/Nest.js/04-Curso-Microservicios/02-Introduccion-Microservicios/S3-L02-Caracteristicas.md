# S3/L02: Características de Microservicios

- **Duración:** 8:05
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=J6nAs8FM2QI)

---

## 📋 Resumen

Análisis de las características fundamentales que definen una arquitectura de microservicios.

---

## 🔑 Características Clave

### 1. **Independencia de Despliegue**
- Cada servicio se despliega de forma autónoma
- No afecta a otros servicios
- Permite CI/CD independiente

### 2. **Independencia de Tecnología**
- Cada servicio puede usar el stack que mejor se adapte
- Ejemplo: Productos en Node.js, ML en Python, Análisis en Go

### 3. **Organización por Capacidades de Negocio**
- Servicios alineados a dominios del negocio
- Equipos multidisciplinarios por servicio

### 4. **Descentralización de Datos**
- Cada servicio tiene su propia base de datos
- No comparten esquemas directamente
- Consistencia eventual

### 5. **Comunicación por Red**
- HTTP/REST
- gRPC
- Mensajería asincrónica (RabbitMQ, Kafka)
- TCP (usado en este curso)

---

## 📊 Comparativa Detallada

| Característica | Monolito | Microservicios |
|----------------|----------|----------------|
| **Tamaño del código** | Grande | Pequeño por servicio |
| **Despliegue** | Todo junto | Independiente |
| **Escalabilidad** | Todo o nada | Selectiva |
| **Tolerancia a fallos** | Baja | Alta (aislada) |
| **Complejidad** | Acoplada | Distribuida |
| **Testing** | Integrado | Por servicio |

---

## 🎯 Principio de Responsabilidad Única

> "Cada microservicio debe hacer una sola cosa y hacerla bien"

```
❌ Mal: Servicio UsuariosPedidosPagos
✅ Bien: 
   - Servicio Usuarios
   - Servicio Pedidos  
   - Servicio Pagos
```

---

## 📝 Notas Personales

```
Tus notas aquí...
```

---

## ✅ Checklist

- [x] Comprender independencia de despliegue
- [x] Entender independencia tecnológica
- [x] Conocer descentralización de datos
- [x] Identificar métodos de comunicación
- [ ] Continuar con L03: Problemas
