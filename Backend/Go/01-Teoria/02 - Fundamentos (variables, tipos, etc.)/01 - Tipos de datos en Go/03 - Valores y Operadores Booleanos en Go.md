---
topic: Fundamentos
subtopic: Booleans
status: En Progreso
fecha_creacion: 2025-09-12
relacionado_con: Golang
---

# Concepto: 03 - Valores y Operadores Booleanos en Go

## 📖 Apuntes

### **Valores Booleanos en Go**

Los valores booleanos son aquellos a los que se les puede asignar `true` o `false` y tienen el tipo `bool`.

```go
package main

import (
    "fmt"
)

func main() {
    var bVal bool // el valor por defecto es false
    fmt.Printf("bVal: %v\n", bVal)
}
```

En el código anterior, "bVal" no se inicializa, por lo que tiene un valor cero. El valor cero para un booleano es **`false`**.

### **Operadores Booleanos en Go**

Los operadores booleanos son aquellos que comparan un valor con otro. A continuación, se muestran seis operadores booleanos diferentes que devuelven un valor de tipo `bool`
```go
package main

import (
    "fmt"
)

func main() {
    // operadores booleanos
    a := 3
    b := 4
    fmt.Println(a == b) // false
    fmt.Println(a != b) // true
    fmt.Println(a < b)  // true
    fmt.Println(a > b)  // false
    fmt.Println(a >= b) // false
    fmt.Println(a <= b) // true
}
```

### **Conversión desde y hacia Strings**

Los strings se pueden convertir a booleanos y viceversa usando el paquete **`strconv`**.

**Convertir un String a un Booleano**
```go
package main

import (
    "fmt"
    "strconv"
)

func main() {
    var a bool

    s := "True" // s puede ser "1", "True", "TRUE", "False", "false", "0", etc.
    a, _ = strconv.ParseBool(s) // La segunda variable retornada es ignorada
    // Devuelve `true` si puede ser convertido, de lo contrario devuelve `false`

    fmt.Println(a) // Salida: true
}
```

	## 💻 Código de Ejemplo

```go
// Escribe tu código de ejemplo aquí
```