Una **función variádica** es aquella que acepta un **número variable de argumentos** (cero o más) de un tipo específico. El término viene de "variable" y "cantidad de argumentos".

Imagina que quieres crear una función que sume números, pero a veces quieres sumar 2, a veces 5, y otras veces 100 números. En lugar de escribir una función para cada caso, usas una función variádica.

### 1. Sintaxis Clave: El Elipsis (`...`)

Para declarar una función como variádica, se utiliza el **elipsis (`...`)** justo antes del tipo del último parámetro.
```go
func nombreFuncion(parametroFijo string, numeros ...int) {
    // ...
}
```
En este ejemplo:

- `parametroFijo` es un argumento normal y obligatorio.
- `numeros ...int` indica que la función puede recibir **cero o más** valores de tipo `int`.
### 2. Accediendo a los Argumentos

Dentro del cuerpo de la función, los argumentos variables (`...int`) se tratan como un **slice** (una lista dinámica) del tipo especificado.

| Declaración      | Tipo dentro de la función    |
| ---------------- | ---------------------------- |
| `numeros ...int` | `[]int` (un slice de enteros |
```go
package main

import "fmt"

// 'sumarTodos' es variádica y acepta cualquier número de enteros
func sumarTodos(numeros ...int) int {
    total := 0
    // Recorremos el slice 'numeros' usando un bucle 'for range'
    for _, numero := range numeros {
        total += numero
    }
    return total
}

func main() {
    // Caso 1: Pasamos 3 argumentos
    fmt.Println("Suma de 1, 2, 3:", sumarTodos(1, 2, 3)) // Output: 6
    
    // Caso 2: Pasamos 5 argumentos
    fmt.Println("Suma de 10, 20, 30, 40, 50:", sumarTodos(10, 20, 30, 40, 50)) // Output: 150
    
    // Caso 3: No pasamos argumentos
    fmt.Println("Suma de cero argumentos:", sumarTodos()) // Output: 0
}
```

### 3. Pasar un Slice a una Función Variádica

¿Qué pasa si ya tienes tus números guardados en un **slice** y quieres pasarlos a la función variádica?

Simplemente tienes que "desempaquetar" el slice usando el elipsis (`...`) al momento de la llamada. Esto le dice a Go que trate los elementos del slice como argumentos individuales.

### Ejemplo de Desempaquetado
```go
package main

import "fmt"

// Misma función variádica de suma
func sumarTodos(numeros ...int) int {
    // ... (el cuerpo es el mismo)
    total := 0
    for _, numero := range numeros {
        total += numero
    }
    return total
}

func main() {
    valores := []int{100, 200, 300, 400}
    // 🛑 ERROR si intentas: sumarTodos(valores) -> Espera int, recibe []int
    // ✅ Desempaquetamos el slice usando '...'
    resultado := sumarTodos(valores...)
    fmt.Println("Resultado del slice:", resultado) // Output: 1000
}
```
### Resumen Rápido

Las funciones variádicas te ofrecen **flexibilidad**. Son esenciales en funciones de utilidad como `fmt.Println`, que puede recibir cualquier número de argumentos de diferentes tipos.