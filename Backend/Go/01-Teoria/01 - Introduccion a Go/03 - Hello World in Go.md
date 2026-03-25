---
topic: Golang
subtopic: Introducción a Go
status: En Progreso
fecha_creacion: 2025-09-12
relacionado_con: Golang
---

# Concepto: 03 - Hello World in Go

## 📖 Apuntes

### Explicación del Código

- `package main`: Todo programa Go debe empezar con un `package`. Un ejecutable debe usar `package main` para indicar que es el punto de entrada.

- `import "fmt"`: La declaración `import` trae un paquete externo. `fmt` (abreviatura de _format_) es un paquete estándar que contiene funciones para formatear texto, incluyendo `Println` para imprimir en la consola.

- `func main() { ... }`: La función `main` es el punto de inicio de un programa ejecutable. Go busca esta función para comenzar la ejecución del código.

- `fmt.Println("Hello, World!")`: Esta línea llama a la función `Println` del paquete `fmt` para imprimir la cadena "Hello, World!" seguida de un salto de línea.
## 💻 Código de Ejemplo

```go
package main

import "fmt"

func main() {
	fmt.Println("Hello, 世界")
}
```