---
topic: Fundamentos
subtopic: Const y iotas
status: En Progreso
fecha_creacion: 2025-09-12
relacionado_con: Golang
---

# Concepto: 05 - Const y iotas

## 📖 Apuntes

**`const`** y **`iota`** son herramientas de Go para declarar constantes, pero tienen funciones muy diferentes

#### Const
La palabra clave `const` se usa para definir valores que no pueden ser modificados durante la ejecución del programa. Estos valores se resuelven en tiempo de compilación. Las constantes pueden ser de cualquier tipo de dato primitivo, como números, booleanos o strings.
```go
const Pi = 3.14159
const Saludo = "Hola, mundo"

// Múltiples constantes se pueden agrupar en un solo bloque
const (
    VelocidadDeLaLuz = 299792458
    NombreDelUsuario = "admin"
)
```

#### Iotas
`iota` es una constante predefinida que actúa como un contador, incrementándose automáticamente en uno con cada nueva constante declarada dentro de un bloque **`const`**. Su valor comienza en 0 y se reinicia cada vez que se usa la palabra clave `const` nuevamente. Esto es ideal para crear enumeraciones (`enums`) de forma sencilla.

```go
package main

import "fmt"

const (
    Cero = iota // 0
    Uno         // 1 (iota se incrementa automáticamente)
    Dos         // 2
    Tres        // 3
)

func main() {
    fmt.Println(Cero, Uno, Dos, Tres) // Salida: 0 1 2 3
}
```
## 💻 Código de Ejemplo

```go
// Escribe tu código de ejemplo aquí
```