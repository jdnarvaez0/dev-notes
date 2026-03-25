---
topic: Fundamentos
subtopic: Punto Flotante
status: En Progreso
fecha_creacion: 2025-09-12
relacionado_con: Golang
---

# Concepto: 02 - Punto Flotante

## 📖 Apuntes

Go es compatible con los estándares de números de punto flotante **IEEE-754**, tanto de 32 bits como de 64 bits. Estos tipos de datos se usan para representar números con decimales.

```go
package main

import (
    "fmt"
)

func main() {
    var f float32
    var f2 float64
    f = 12.34567890123456
    f2 = 12.34567890123456
    fmt.Println(f, f2) // Salida: "12.345679 12.34567890123456"
}
```

En este ejemplo, la variable `f` (`float32`) solo puede almacenar un número con una precisión limitada, por lo que trunca los decimales al momento de la impresión. Por otro lado, `f2` (`float64`) tiene mayor precisión y puede mostrar el número completo.

### **Pérdida de Precisión**

La pérdida de precisión ocurre cuando se convierte un número de punto flotante de 64 bits a 32 bits, ya que el tipo de 32 bits no tiene la capacidad para almacenar tantos decimales.

```go
package main

import (
    "fmt"
)

func main() {
    var f1 float32
    var f2 float64

    f2 = 1.234567890123
    f1 = float32(f2) // Convierte de float64 a float32

    fmt.Println(f1) // Salida: "1.2345679"
}
```

En este caso, la variable `f1` pierde parte de su valor original debido a la conversión, ya que `float32` solo puede manejar alrededor de 7 decimales de precisión.

### **Números Complejos**

Los números de punto flotante también se utilizan en los números complejos de Go. Las partes real e imaginaria de un número complejo (`complex64` y `complex128`) son flotantes.

`complex64` se compone de dos `float32`, mientras que `complex128` se compone de dos `float64`.

**Ejemplo de uso de números complejos:**
```go
package main

import "fmt"

func main() {
    // Declaración de un número complejo
    var c complex64 = 5 + 10i

    // Acceder a las partes real e imaginaria
    fmt.Printf("La parte real es: %f\n", real(c))
    fmt.Printf("La parte imaginaria es: %f\n", imag(c))
}
```
## 💻 Código de Ejemplo

```go
// Escribe tu código de ejemplo aquí
```