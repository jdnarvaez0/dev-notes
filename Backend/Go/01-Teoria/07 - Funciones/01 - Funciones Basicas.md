## 1. Definición y Sintaxis Básica

Una función en Go se declara usando la palabra clave **`func`**. Es la forma de empaquetar un bloque de código que realiza una tarea específica para poder **reutilizarlo**.

```go
func nombreDeFuncion(parametro1 tipo1, parametro2 tipo2) tipoDeRetorno {
    // Bloque de código a ejecutar
    return valorDeRetorno
}
```
Ejemplo sencillo

```go
package main

import "fmt"

// Esta función no toma parámetros ni devuelve valores.
func saludar() {
    fmt.Println("¡Hola desde Go!")
}

func main() {
    saludar() // Llamada a la función
}
```

## 2. Parámetros y Valores de Retorno

Las funciones pueden recibir datos (llamados **parámetros** o argumentos) y devolver un resultado (llamado **valor de retorno**).
### A. Parámetros

Los parámetros se especifican con su **nombre** y su **tipo**.
```go
// La función 'sumar' toma dos parámetros enteros (a y b)
func sumar(a int, b int) int {
    return a + b
}

func main() {
    resultado := sumar(5, 3)
    fmt.Println("La suma es:", resultado) // Output: 8
}
```
**Tip:** Si varios parámetros son del mismo tipo, puedes agrupar el tipo al final (como en `(a, b int)`.

### B. Valores de Retorno

El tipo del valor que la función va a devolver se especifica después de la lista de parámetros.
```go
// La función 'obtenerNombreCompleto' devuelve un valor de tipo 'string'
func obtenerNombreCompleto(nombre string, apellido string) string {
    return nombre + " " + apellido
}

func main() {
    nombre := obtenerNombreCompleto("Juan", "Pérez")
    fmt.Println(nombre) // Output: Juan Pérez
}
```

## 3. Retornos Múltiples (Multiple Returns)

Una de las características más útiles y distintivas de Go es que una función puede devolver **varios valores**. Esto se usa frecuentemente para devolver el resultado de una operación **junto con un posible error**.
```go
import "fmt"

// Esta función devuelve un entero y un booleano
func dividir(dividendo int, divisor int) (int, bool) {
    if divisor == 0 {
        // Si el divisor es 0, devolvemos 0 y 'false' (indicando error)
        return 0, false
    }
    // Si la división es posible, devolvemos el cociente y 'true'
    return dividendo / divisor, true
}

func main() {
    cociente, ok := dividir(10, 2)
    if ok {
        fmt.Println("La división es:", cociente) // Output: 5
    }

    cocienteError, okError := dividir(10, 0)
    if !okError {
        fmt.Println("Error: No se puede dividir por cero.") // Output: Error...
        fmt.Println("Resultado de error:", cocienteError) // Output: 0
    }
}
```

## 4. Funciones como Ciudadanos de Primera Clase (First-Class Citizens)

Esto significa que, al igual que una variable (`int`, `string`, etc.), puedes tratar una función como un valor:

1. **Asignarla a una variable.**
2. **Pasarla como argumento** a otra función.
3. **Devolverla** como el valor de retorno de otra función.

##### Ejemplo de Asignación a una Variable
```go
import "fmt"

func operacion(a, b int) int {
    return a * b
}

func main() {
    // 1. Asignar la función 'operacion' a una variable llamada 'calculo'
    calculo := operacion
    
    // 2. Usar la variable 'calculo' como si fuera la función original
    resultado := calculo(4, 5)

    fmt.Println("Resultado del cálculo:", resultado) // Output: 20
}
```