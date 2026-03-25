---
topic: Fundamentos
subtopic: Scope
status: En Progreso
fecha_creacion: 2025-09-12
relacionado_con: Golang
---

# Concepto: Scope y Shadowing

## 📖 Apuntes

El **ámbito (scope)** en Go se refiere a la parte del código donde una variable es visible y accesible. Cada vez que declaras una variable, esta tiene un ámbito específico. Entenderlo es crucial para evitar errores y escribir código limpio

#### **Ámbito (Scope)**
Una variable puede tener diferentes niveles de ámbito:

1. **Ámbito de Bloque**: Una variable declarada dentro de un bloque de código (como un `if`, `for`, o un par de llaves `{}`) solo es visible dentro de ese bloque. Es el ámbito más común.
2. **Ámbito de Función**: Una variable declarada en el nivel superior de una función (sin estar en un bloque anidado) es visible en toda la función.
3. **Ámbito de Paquete**: Una variable declarada fuera de cualquier función es visible en todo el paquete.

#### **Sombreado (Shadowing)**

El **sombreado** ocurre cuando declaras una nueva variable dentro de un ámbito interno que tiene el mismo nombre que una variable en un ámbito externo. La nueva variable "oculta" a la variable del ámbito superior.

Esto es algo que debes manejar con cuidado, ya que puede llevar a errores sutiles, especialmente en bloques anidados o en funciones anónimas.

## 💻 Código de Ejemplo

```go
package main

import "fmt"

// Esta variable 'x' tiene ámbito de paquete.
var x = "global"

func main() {
    fmt.Println("Ámbito 1:", x) // Salida: global
    // Declara una nueva variable 'x' en el ámbito de la función.
    // Esta nueva 'x' sombrea a la global.
    x := "local" 
    fmt.Println("Ámbito 2:", x) // Salida: local
    {
        // Un nuevo bloque. Declara otra variable 'x'.
        // Esta 'x' sombrea a la del ámbito de la función.
        x := "bloque anidado" 
        fmt.Println("Ámbito 3:", x) // Salida: bloque anidado
    }
    // Al salir del bloque, la variable 'x' del bloque anidado desaparece.
    // Volvemos a ver la 'x' del ámbito de la función.
    fmt.Println("Ámbito 4:", x) // Salida: local
}
```