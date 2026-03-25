Una **Función Anónima** (o _function literal_ o _lambda_) es, como su nombre lo indica, una función **declarada sin un nombre**. Se definen _en línea_ justo donde se necesitan.

Recuerda que ya vimos que las funciones en Go son **ciudadanos de primera clase**, lo que hace que las funciones anónimas sean muy versátiles.
### 1. Sintaxis Básica

La estructura es la misma que la de una función normal, simplemente se omite el nombre y se define directamente:

```go
func(parámetros) (valoresDeRetorno) {
    // Cuerpo de la función anónima
}
```

### 2. Formas Comunes de Uso

Una función anónima se usa típicamente de tres maneras:

#### A. Asignada a una Variable (Como un Valor)

Puedes asignar la función a una variable para poder llamarla más tarde, tal como harías con cualquier otra función con nombre.
```go
package main

import "fmt"

func main() {
    // Declaración de la función anónima y asignación a la variable 'multiplicar'
    multiplicar := func(a, b int) int {
        return a * b
    }
    // Llamada a la función a través de la variable
    resultado := multiplicar(6, 7)
    fmt.Println("El resultado es:", resultado) // Output: 42
}
```

#### B. Ejecutada Inmediatamente (IIFE)

Puedes declarar la función y ejecutarla inmediatamente después de su definición. Esto se conoce como **Immediately-Invoked Function Expression** (IIFE). Es útil para aislar la inicialización o para crear un ámbito local de variables.

Para hacer esto, simplemente añades los paréntesis `()` con los argumentos (si los hay) inmediatamente después de la llave de cierre `}`.
```go
package main

import "fmt"

func main() {
    // El resultado de la ejecución inmediata se asigna a 'valorInicial'
    valorInicial := func(base int) int {
        // Lógica de inicialización
        return base * 10
    }(5) // <-- ¡Aquí se llama la función con el argumento 5!
    fmt.Println("El valor inicial es:", valorInicial) // Output: 50
}
```

#### C. Uso como Callback o Argumento

Este es un uso fundamental. Se utiliza mucho en las **goroutines** (concurrencia) y para proporcionar lógica personalizada a otra función (callbacks).
```go
package main

import "fmt"
import "time"

func main() {
    fmt.Println("Iniciando tarea concurrente...")
    
    // Iniciar una goroutine usando una función anónima
    go func() {
        time.Sleep(100 * time.Millisecond)
        fmt.Println("¡Esta función anónima se ejecutó de forma concurrente!")
    }() // No hay argumentos, pero se necesita el () para ejecutar
    
    // El programa principal espera un momento para que la goroutine termine
    time.Sleep(200 * time.Millisecond) 
    fmt.Println("Programa principal terminado.")
}
```

### 3. Clausuras (Closures)

El concepto más poderoso de las funciones anónimas es la **Clausura**.

Una clausura es una función anónima que "captura" o **accede a las variables que están en su ámbito externo** (el ámbito donde fue declarada), incluso después de que ese ámbito externo haya terminado de ejecutarse.

En el siguiente ejemplo, la función anónima accede y **modifica** la variable `contador` que está fuera de ella.

```go
package main

import "fmt"

func main() {
    // Variable externa
    contador := 0
    
    // Función anónima que accede y modifica 'contador'
    incrementar := func() {
        contador++ // Accede a la variable 'contador' de main
        fmt.Println("Contador actual:", contador)
    }
    
    incrementar() // Output: Contador actual: 1
    incrementar() // Output: Contador actual: 2
    incrementar() // Output: Contador actual: 3
    
    // La variable 'contador' original ha sido modificada
    fmt.Println("Valor final de contador en main:", contador) // Output: 3
}
```