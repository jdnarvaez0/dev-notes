### Strings

En Go, un **string** es una secuencia de **bytes** inmutable. Esto significa que una vez que se crea un string, no se puede cambiar su contenido. Si necesitas modificar una cadena, debes crear una nueva con los cambios deseados. A diferencia de otros lenguajes, los strings en Go no son un simple arreglo de caracteres. Son **secuencias de bytes de solo lectura**.

Go utiliza la codificación **UTF-8** de forma predeterminada para sus strings. Esto es crucial porque UTF-8 es una codificación de longitud variable, lo que significa que un solo "carácter" (o lo que Go llama una **rune**) puede ocupar uno o más bytes.

```go
package main

import "fmt"

func main() {
	s := "Hola, mundo! 👋"
	fmt.Println("String:", s)
	fmt.Println("Longitud en bytes:", len(s))
}
```
En el ejemplo anterior, `len(s)` devuelve la cantidad de bytes que ocupa el string, no el número de caracteres visibles, ya que el emoji ocupa varios bytes.

### Bytes
Un **byte** en Go es un alias para el tipo **`uint8`**, que representa un entero sin signo de 8 bits. Cuando trabajas con un string, puedes acceder a sus bytes individuales. Esto es útil para tareas de bajo nivel, como la manipulación de datos binarios o la conversión entre codificaciones.

Puedes acceder a los bytes de un string iterando sobre él.
```go
package main

import "fmt"

func main() {
	s := "Go"
	fmt.Println("Recorriendo bytes:")
	for i := 0; i < len(s); i++ {
		fmt.Printf("Byte en la posición %d: %d (%c)\n", i, s[i], s[i])
	}
}
```
El bucle anterior imprimirá los valores numéricos (bytes) y los caracteres correspondientes para "Go".

### Runes
Una **rune** en Go es un alias para el tipo **`int32`** y representa un punto de código **Unicode**. En términos más simples, una rune es lo que la mayoría de la gente considera un "carácter". Go maneja las runes para iterar correctamente sobre los caracteres de un string que pueden tener múltiples bytes, como los que tienen acentos, o emojis.

Para iterar sobre los caracteres Unicode de un string (las runes), puedes usar un bucle `for...range`.
```go
package main

import "fmt"

func main() {
	s := "Hola, mundo! 👋"
	fmt.Println("Recorriendo runes:")
	for i, r := range s {
		fmt.Printf("Rune en la posición %d: %c (punto de código: %d)\n", i, r, r)
	}
}
```
El bucle `for...range` itera sobre los **puntos de código Unicode** (runes) y devuelve la posición de inicio del byte de cada rune (el índice `i`) y la propia rune (`r`). Esto es la forma correcta de trabajar con caracteres en Go, ya que maneja internamente la decodificación UTF-8.

### Characters

En Go, el concepto de **"character"** como tipo de datos independiente no existe de la misma manera que en otros lenguajes. El tipo `byte` representa un carácter ASCII (que ocupa un solo byte) y el tipo `rune` representa un carácter Unicode (que puede ocupar varios bytes en UTF-8).

Es importante recordar la distinción:

- **Byte**: `uint8`, un solo octeto (8 bits).
    
- **Rune**: `int32`, un punto de código Unicode.
    

Cuando el contexto es un string, el término "carácter" se refiere al concepto de una **rune**, ya que Go está diseñado para manejar texto Unicode de forma nativa y eficiente. Si trabajas con texto, es más seguro y correcto usar `for...range` para iterar sobre las runes en lugar de usar un bucle `for` tradicional que recorre los bytes, a menos que tu objetivo sea la manipulación de datos a nivel de bytes.