---
topic: ""
subtopic: ""
status: "En Progreso" # Opciones: En Progreso, Completado, Repasar
fecha_creacion: "2025-09-12"
relacionado_con: ""
---

# Concepto: 04 - Comandos de Go (CLI)

## 📖 Apuntes

### Comandos de Go más Usados

- **`go build`**: Compila los paquetes y dependencias. Crea un archivo ejecutable en el mismo directorio.
- **`go run`**: Compila y ejecuta el código en un solo paso. Es ideal para probar rápidamente un programa sin generar un archivo ejecutable permanente.
- **`go test`**: Ejecuta las pruebas unitarias y de integración para el paquete actual. Busca archivos que terminan en `_test.go`.
- **`go fmt`**: Formatea el código fuente para seguir las convenciones de estilo de Go. Es una herramienta indispensable para mantener la consistencia en el código.
- **`go get`**: Descarga e instala paquetes y dependencias externas. Se utiliza para añadir nuevas librerías a un proyecto.
- **`go mod init`**: Inicializa un nuevo módulo de Go en el directorio actual. Esto crea un archivo `go.mod` para gestionar las dependencias del proyecto.
- **`go mod tidy`**: Elimina las dependencias que ya no se utilizan en el archivo `go.mod` y añade las que faltan. Mantiene el archivo de dependencias limpio y actualizado.
- **`go version`**: Muestra la versión de Go instalada en tu sistema.
- **`go doc`**: Muestra la documentación de un paquete o función.
- **`go env`**: Muestra información sobre el entorno de Go, incluyendo las variables de entorno.
- **`go clean`**: Elimina archivos objeto, ejecutables y otros archivos creados por el compilador.
- **`go install`**: Compila e instala un paquete en el directorio `$GOPATH/bin`. Es útil para instalar herramientas o comandos globales.

## 💻 Código de Ejemplo

```go
// Escribe tu código de ejemplo aquí
```