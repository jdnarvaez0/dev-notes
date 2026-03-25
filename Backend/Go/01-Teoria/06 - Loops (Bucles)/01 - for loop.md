El bucle `for` en Go es la única estructura de bucle que existe, pero es increíblemente flexible y puede usarse para todo tipo de iteraciones. A diferencia de otros lenguajes que tienen `for`, `while`, y `do-while`, Go consolida toda esta funcionalidad en una sola palabra clave.

### La Forma Clásica del Bucle `for`

La forma más común y clásica del bucle `for` es la que se usa en lenguajes como C++ o Java. Consiste en tres componentes, separados por punto y coma:

1. **Inicialización**: Se ejecuta una vez al inicio del bucle.
2. **Condición**: Se evalúa antes de cada iteración. Si es `true`, el bucle continúa. Si es `false`, el bucle se detiene.
3. **Post-declaración**: Se ejecuta después de cada iteración del bucle.
### for loop syntax
```go
for initialisation; condition; post { }
```
```go
package main

import "fmt"

func main() {
    // Clásico for loop
    for i := 0; i < 5; i++ {
        fmt.Println("Iteración:", i)
    }
}
```
Este código imprimirá los números del 0 al 4.

### Bucle `while` en Go

Puedes emular la funcionalidad de un bucle `while` simplemente omitiendo las cláusulas de inicialización y post-declaración. El bucle se ejecutará mientras la condición sea verdadera
```go
package main

import "fmt"

func main() {
    suma := 1
    // Actúa como un bucle while
    for suma < 100 {
        suma += suma
    }
    fmt.Println("La suma final es:", suma)
}
```
En este caso, el bucle se ejecutará hasta que `suma` sea 128, que es la primera potencia de 2 mayor o igual a 100.

### Bucle Infinito

Si omites las tres partes de la declaración `for` (inicialización, condición y post-declaración), crearás un bucle infinito. Estos bucles son útiles cuando necesitas una iteración continua, por ejemplo, en un servidor que siempre está escuchando. Puedes salir de él usando una declaración `break`.
```go
package main

import "fmt"

func main() {
    // Bucle infinito
    for {
        fmt.Println("Este bucle se ejecutará para siempre.")
        break // Esto detiene el bucle
    }
}
```