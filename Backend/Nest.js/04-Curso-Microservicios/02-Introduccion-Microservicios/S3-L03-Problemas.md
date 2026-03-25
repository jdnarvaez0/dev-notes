# S3/L03: Otros Problemas para Microservicios

- **Duración:** 13:58
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=CqGqcploSbE)

---

## 📋 Resumen

Análisis de los desafíos y problemas que surgen al implementar arquitecturas de microservicios.

---

## ⚠️ Problemas Comunes

### 1. **Complejidad Distribuida**
- Múltiples servicios = múltiples puntos de fallo
- Dificultad para debuggear
- Latencia en comunicación

### 2. **Consistencia de Datos**
- Transacciones distribuidas
- Patrón Saga
- Consistencia eventual

```
Servicio A → Actualiza datos
     ↓
Servicio B → ¿Ya tiene los datos actualizados?
```

### 3. **Monitoreo y Logging**
- Logs distribuidos
- Tracing distribuido
- Observabilidad

### 4. **Seguridad**
- Autenticación entre servicios
- Autorización
- Gestión de secretos

### 5. **Versionado de APIs**
- Breaking changes
- Múltiples versiones soportadas
- Contratos de API

---

## 🛠️ Soluciones y Patrones

### API Gateway
```
Cliente → Gateway → Servicios
              ↓
         Autenticación, Rate Limiting, etc.
```

### Service Discovery
- Consul
- Eureka
- Kubernetes DNS

### Circuit Breaker
- Evita cascada de fallos
- Fallbacks

---

## 📋 Checklist de Preparación

Antes de adoptar microservicios:

- [ ] DevOps maduro
- [ ] Monitoreo centralizado
- [ ] Equipos organizados
- [ ] Definición de boundaries claros
- [ ] Estrategia de datos

---

## 📝 Notas Personales

```
Tus notas aquí...
```

---

## ✅ Checklist

- [x] Identificar problemas comunes
- [x] Conocer patrones de solución
- [x] Entender complejidad distribuida
- [ ] Continuar con L04: Crear Apps
