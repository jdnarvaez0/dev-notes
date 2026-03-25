En Go, cuando pasas una variable como argumento a una función, el mecanismo que usa el lenguaje se llama **Llamada por Valor**.

### ¿Qué Significa "Llamada por Valor"?

Significa que la función recibe una **copia independiente** del valor de la variable original, no una referencia a la variable en sí.

**Analogía del Documento:** Imagina que tienes un documento importante.

- **Call by Value:** Haces una fotocopia del documento y se la entregas a la función. Si la función raya o modifica la fotocopia, tu documento original permanece **intacto**.
- **Call by Reference (lo opuesto):** Le entregas el documento original. Cualquier modificación que haga la función afecta directamente a tu original.
### 1. El Comportamiento por Defecto

En Go, **todos los tipos de datos** (enteros, cadenas, booleanos, `structs`, `arrays`, etc.) se pasan a las funciones **por valor**.
```go
package main

import "fmt"

// La función toma una copia del entero 'x'
func modificarValor(x int) {
    x = x + 10 // SOLO modifica la COPIA local de 'x'
    fmt.Println("Dentro de la función, x =", x)
}

func main() {
    numero := 5
    fmt.Println("Antes de la función, numero =", numero) // Output: 5
    modificarValor(numero) // Pasa una COPIA del valor 5
    
    // La variable 'numero' original NO ha cambiado
    fmt.Println("Después de la función, numero =", numero) // Output: 5
}
```
**Resultado:** A pesar de que la función `modificarValor` cambió el valor de su parámetro interno `x`, la variable original `numero` en `main` sigue siendo 5. Esto asegura la **seguridad** e **integridad** de los datos.

### 2. Implicaciones y Desventajas

El "Call by Value" tiene pros y contras:

#### ✅ **Ventajas (Seguridad y Previsibilidad)**

- **Seguridad de Datos:** La función no puede corromper accidentalmente los datos originales del código que la llamó. Esto hace que el código sea más seguro y más fácil de depurar.
- **Previsibilidad:** Siempre sabes que la variable original estará intacta.

#### ❌ **Desventajas (Costo y Rendimiento)**

- **Costo de Copia:** Si pasas una estructura (`struct`) muy grande o un _array_ grande (que se pasan por valor), Go tiene que **copiar todo el bloque de memoria** asociado. Esto consume tiempo del CPU y memoria.
- **Imposibilidad de Modificar:** No puedes diseñar una función que _deba_ modificar un argumento directamente, lo cual a veces es necesario.

### 3. Soluciones: Cómo Lograr "Call by Reference" en Go

Cuando realmente necesitas que una función modifique la variable original o quieres evitar el costo de la copia, Go te ofrece soluciones que simulan la "Llamada por Referencia":

|Tipo de Dato|Mecanismo|Comportamiento|
|---|---|---|
|**`structs`, `arrays` (Tipos de Valor)**|**Punteros** (`*T`)|Pasas la **dirección de memoria** (una copia de la dirección, que es un valor pequeño). La función usa esa dirección para acceder y modificar el dato original.|
|**`slices`, `maps`, `channels` (Tipos de Referencia)**|**Automático**|Estos son **tipos de referencia**. Go los pasa **por valor**, pero ese valor copiado es un **descriptor** (un encabezado pequeño) que contiene una referencia a los datos subyacentes. Modificar los datos a través de esta copia del descriptor _sí_ afecta a los datos originales.|

**Conclusión clave:** Para tipos de valor grandes como un `struct` de 1MB, debes pasarlo como **puntero** (`*MiStruct`) para evitar copiar 1MB de memoria.