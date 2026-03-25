# S6/L04: Docker | Levantar PostgreSQL

- **Duración:** 9:13
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=DACzE7mazfA)

---

## 📋 Resumen

Configuración de Docker Compose para PostgreSQL.

---

## 🐳 Docker Compose

### `orders-ms/docker-compose.yml`
```yaml
version: '3.8'

services:
  orders-db:
    image: postgres:16-alpine
    container_name: orders-database
    restart: always
    ports:
      - "5432:5432"
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: ordersdb
    volumes:
      - postgres-data:/var/lib/postgresql/data

volumes:
  postgres-data:
```

---

## 🚀 Comandos Docker

```bash
# Iniciar contenedor
docker-compose up -d

# Ver logs
docker-compose logs -f orders-db

# Detener
docker-compose down

# Detener y eliminar datos
docker-compose down -v
```

---

## 🔍 Verificar Conexión

```bash
# Entrar al contenedor
docker exec -it orders-database psql -U postgres -d ordersdb

# Comandos SQL
\dt          # Listar tablas
\q           # Salir
```

---

## 📝 Notas

- PostgreSQL corre en puerto 5432
- Los datos persisten en volumen `postgres-data`
- Alpine es versión ligera de la imagen

---

## ✅ Checklist

- [x] Crear docker-compose.yml
- [x] Iniciar contenedor PostgreSQL
- [x] Verificar conexión
- [ ] Continuar con L05: Prisma
