`if` evalúa la condición y `else` maneja el camino alternativo cuando esa condición no se cumple.

### La Lógica `if-else`

El bloque de código que sigue a un **`if`** se ejecuta solo si su condición es **verdadera**. El bloque de código que sigue a un **`else`** se ejecuta si todas las condiciones anteriores son **falsas**. Piénsalo como una elección binaria: si `esto` sucede, haz `esto`, de lo contrario, haz `aquello`.

En Go, el `else` debe estar en la misma línea que la llave de cierre del bloque `if`, sin saltos de línea intermedios. Es una regla de formato que el compilador aplica para garantizar la legibilidad.
```go
package main

import "fmt"

func main() {
    temperatura := 22

    if temperatura > 25 {
        fmt.Println("Hace calor, ponte algo ligero.")
    } else {
        fmt.Println("La temperatura es agradable.")
    }
}
```
En este ejemplo, la condición `temperatura > 25` es falsa, por lo que el programa omite el primer bloque y ejecuta el código dentro del `else`, imprimiendo "La temperatura es agradable.".

### Encadenando `if-else if-else`

Para manejar múltiples condiciones, puedes encadenar bloques de código usando `if`, `else if`, y finalmente un `else`. El programa evalúa cada condición en orden. En cuanto encuentra una que es **verdadera**, ejecuta el bloque de código correspondiente y luego salta al final de toda la estructura `if-else if-else`.
```go
package main

import "fmt"

func main() {
    calificacion := 75
    if calificacion >= 90 {
        fmt.Println("¡Excelente! Aprobaste con A.")
    } else if calificacion >= 80 {
        fmt.Println("¡Bien! Aprobaste con B.")
    } else if calificacion >= 70 {
        fmt.Println("Aprobaste con C.")
    } else {
        fmt.Println("Lo siento, no aprobaste.")
    }
}
```
En este caso, la calificación de 75 no es ni mayor o igual a 90, ni mayor o igual a 80. El programa continúa al tercer `else if`, donde la condición `calificacion >= 70` es verdadera. Se ejecuta el bloque `fmt.Println("Aprobaste con C.")` y luego el programa no evalúa el bloque `else` final.

### Uso de la Declaración de Inicialización

La sintaxis del `if-else` también se integra perfectamente con la declaración de inicialización opcional que vimos antes. La variable declarada en la inicialización está disponible tanto en el bloque `if` como en los bloques `else if` y `else` que lo sigan.
```go
package main

import "fmt"
import "math/rand"

func main() {
    // La variable `num` solo existe dentro de esta estructura.
    if num := rand.Intn(10); num > 5 {
        fmt.Printf("Generé %d, es mayor que 5.\n", num)
    } else {
        fmt.Printf("Generé %d, es 5 o menos.\n", num)
    }
}
```
