# S5/L05: Paginar Resultados y Enviar Payload

- **Duración:** 4:52
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=oetRSCFoZng)

---

## 📋 Resumen

Revisión de cómo se envían los parámetros de paginación al microservicio.

---

## 🔍 Cómo Funciona

```
Cliente HTTP              Gateway                 Products MS
     |                      |                        |
     | GET /products        |                        |
     | ?page=1&limit=5 ---> |                        |
     |                      | send({cmd: 'find_all'},|
     |                      |  {page: 1, limit: 5}) ->|
     |                      |                        |
     |                      | <-------- Respuesta    |
     | <------------------  |                        |
```

---

## 📝 Notas

- `@Query()` automáticamente valida y transforma
- El DTO se envía como payload al microservicio
- El microservicio usa el mismo DTO para validar

---

## ✅ Checklist

- [x] Entender flujo de datos
- [x] Validar paginación
- [ ] Continuar con L06: Manejo de excepciones
