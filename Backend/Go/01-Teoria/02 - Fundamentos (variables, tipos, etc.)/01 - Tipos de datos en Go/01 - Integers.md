---
topic: Fundamentos
subtopic: Integers
status: En Progreso
fecha_creacion: 2025-09-12
relacionado_con: Golang
---

# Concepto: 01 - Integers

## 📖 Apuntes

### Enteros con signo:

- **`int8`**: Puede almacenar valores desde -128 hasta 127. Esto se denominan enteros de 8 bits.
- **`int16`**: Almacena enteros con signo de 16 bits, con un rango de -32,768 a 32,767.
- **`int32`** (también conocido como `rune`): Utilizado para caracteres Unicode y tiene un rango de -2,147,483,648 a 2,147,483,647.
- `int64`: Maneja números enteros con signo de 64 bits, con un rango de -9,223,372,036,854,775,808 a 9,223,372,036,854,775,807.
- **`int`**: Su tamaño depende de la arquitectura subyacente (32 o 64 bits).

### Enteros sin signo, o sólo valores positivos.

- **`uint8`** (también conocido como `byte`): Representa enteros sin signo de 8 bits, con valores entre 0 y 255.
- `**uint16**`: Números desde 0 a 65,535. Almacena enteros sin signo de 16 bits.
- **`uint32`**: Utilizado para números grandes sin signo, con un rango de 0 a 4,294,967,295.
- **`uint64`**: Almacena enteros sin signo de 64 bits, con un rango de 0 a 18,446,744,073,709,551,615.
- **`uint`**: Su tamaño también depende de la arquitectura (32 o 64 bits).

### Conversión de Tipos (Type Casting)

Go es un lenguaje con tipos estrictos. No puedes realizar operaciones directamente entre enteros de diferentes tipos (ej. un `int` y un `int32`) sin una **conversión explícita**.

```go
package main

import "fmt"

func main() {
    // Conversión de int a float64
    var a int = 10
    var b float64 = float64(a) // Se convierte el int 'a' a float64
    fmt.Printf("De int a float64: %f\n", b)
    // Conversión de float64 a int (¡ojo con la pérdida de datos!)
    var c float64 = 9.99
    var d int = int(c) // Se pierde la parte decimal
    fmt.Printf("De float64 a int: %d\n", d)
    // Conversión de int a uint (entero sin signo)
    var e int = -50
    var f uint = uint(e) // Cuidado: si el valor es negativo, resultará en un número muy grande
    fmt.Printf("De int a uint (número negativo): %d\n", f)
    // Conversión de un número grande a un tipo más pequeño
    var g int64 = 300
    var h int8 = int8(g) // ¡Pérdida de datos por desbordamiento! int8 va de -128 a 127
    fmt.Printf("De int64 a int8: %d\n", h)
}
```

### Inferencia de Tipos

Cuando declaras una variable usando el operador corto `:=`, Go infiere el tipo como **`int`** por defecto para cualquier número entero

```go
package main

import "fmt"

func main() {
    numero := 42 // Go lo infiere como un `int`
    fmt.Printf("El tipo de 'numero' es: %T\n", numero) 
}
```
## 💻 Código de Ejemplo

```go
// Escribe tu código de ejemplo aquí
```