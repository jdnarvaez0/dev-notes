---
topic: Fundamentos
subtopic: Variables
status: En Progreso
fecha_creacion: 2025-09-12
relacionado_con: Golang
---

# Concepto: 02 - Declaración de variables

## 📖 Apuntes

Existen dos formas de declarar variables en Golang, con la palabra clave `var` y con la **declaración corta** `:=` cada una tiene sus propios casos de uso y reglas

#### 1. **Declaración con `var`**
Esta es la forma más explícita y tradicional de declarar una variable. Es útil cuando quieres declarar una variable sin asignarle un valor inicial, o cuando la declaras a nivel de paquete (fuera de cualquier función). Go asignará automáticamente el **valor cero** (`zero value`) del tipo de dato si no lo inicializas

```go
var nombreDeLaVariable tipo
```

##### Ejemplo

```go
package main

import "fmt"

var a int // Declaración a nivel de paquete. El valor es 0.

func main() {
    var b string = "Hola" // Declaración dentro de una función con asignación.
    var c bool            // Declaración sin asignación. El valor es false.

    fmt.Println(a)
    fmt.Println(b)
    fmt.Println(c)
}
```

#### 2. Declaración Corta `:=`
Esta es la forma más común y preferida en Go por ser concisa. El compilador **infiere el tipo de dato** basándose en el valor que le asignas. Solo se puede usar **dentro de una función** y para variables que se declaran por primera vez. No puedes usar `:=` para declarar variables a nivel de paquete.

```go
nombreDeLaVariable := valor
```

```go
package main

import "fmt"

func main() {
    nombre := "Ana"  // El compilador infiere que `nombre` es tipo `string`.
    edad := 30       // El compilador infiere que `edad` es tipo `int`.
    precio := 99.99  // El compilador infiere que `precio` es tipo `float64`.
    fmt.Println(nombre, edad, precio)
}
```

| Característica     | `var`                                               | `:=` (Declaración Corta)                 |
| :----------------- | :-------------------------------------------------- | :--------------------------------------- |
| **Uso común**      | Variables a nivel de paquete o sin inicialización.  | Variables locales (dentro de funciones). |
| **Tipo de dato**   | Se especifica explícitamente.                       | Se infiere automáticamente.              |
| **Inicialización** | Opcional. Si no se inicializa, tiene su valor cero. | Siempre debe tener un valor inicial.     |
## 💻 Código de Ejemplo

```go
// Escribe tu código de ejemplo aquí
```