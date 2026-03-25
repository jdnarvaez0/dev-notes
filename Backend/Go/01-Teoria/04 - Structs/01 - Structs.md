las **Structs** en Go: son tipos de datos personalizados que agrupan campos relacionados bajo un único nombre. Son la base para crear estructuras de datos complejas y organizar información en programas de Go. En esencia, una `struct` es un conjunto de variables, cada una con un nombre y un tipo, que se agrupan para formar un nuevo tipo de dato

### ¿Por qué usar Structs?

Las `structs` son fundamentales en Go por varias razones:

1. **Organización de datos**: Permiten agrupar datos relacionados de manera lógica. Por ejemplo, en lugar de tener variables sueltas como `nombre`, `apellido`, `edad`, y `email`, puedes agruparlas en una única `struct` llamada `Persona`.
2. **Modelos de datos**: Son ideales para representar modelos de datos de la vida real, como usuarios, productos o registros de una base de datos.
3. **Encapsulación**: Aunque Go no tiene clases como en otros lenguajes (como Java o C++), las `structs` junto con los métodos (funciones asociadas a una `struct`) ofrecen una forma de encapsular datos y comportamientos relacionados.

### Sintaxis de una Struct

Para definir una `struct`, se usa la palabra clave `type`, seguida del nombre de la `struct` y luego la palabra clave `struct`. Dentro de las llaves, se declaran los campos con su nombre y tipo.

```go
// Definición de la struct Persona
type Persona struct {
    Nombre   string
    Apellido string
    Edad     int
    Email    string
}
```
En este ejemplo, la `struct` `Persona` tiene cuatro campos: `Nombre` (de tipo `string`), `Apellido` (de tipo `string`), `Edad` (de tipo `int`), y `Email` (de tipo `string`).

### Creando e Inicializando Structs

Puedes crear una instancia de una `struct` de varias maneras:

1. **Sintaxis literal**: Esta es la forma más común.
```go
// Creación e inicialización de una struct
var p1 Persona = Persona{
    Nombre:   "Juan",
    Apellido: "Pérez",
    Edad:     30,
    Email:    "juan.perez@example.com",
}
```

También puedes omitir los nombres de los campos, pero debes mantener el orden de la definición de la `struct`. Esto no es recomendable, ya que es menos legible y propenso a errores.
```go
var p2 Persona = Persona{"Ana", "Gómez", 25, "ana.gomez@example.com"}
```

2. **Inicialización con `new`**: La función `new` devuelve un puntero a una instancia de la `struct`.
```go
// p3 es un puntero a una Persona
p3 := new(Persona) 
p3.Nombre = "Carlos"
```

### Accediendo y Modificando Campos

Para acceder a los campos de una `struct`, se usa la **notación de punto** (`.`). También se usa la misma notación para modificarlos.
```go
package main

import "fmt"

type Persona struct {
	Nombre   string
	Apellido string
	Edad     int
}

func main() {
	p := Persona{
		Nombre:   "María",
		Apellido: "López",
		Edad:     28,
	}
	// Acceder a los campos
	fmt.Println("Nombre:", p.Nombre)
	fmt.Println("Edad:", p.Edad)
	// Modificar un campo
	p.Edad = 29
	fmt.Println("Nueva edad:", p.Edad)
}
```

### Structs Anidadas y Anónimas

Puedes anidar una `struct` dentro de otra para crear estructuras de datos más complejas.
```go
type Direccion struct {
	Calle    string
	Numero   int
	Ciudad   string
}

type Empleado struct {
	Nombre     string
	Cargo      string
	InfoDireccion Direccion // Struct anidada
}
```
Para acceder a los campos de una `struct` anidada, se usa la notación de punto en cascada: `e.InfoDireccion.Ciudad`.

También puedes crear `structs` **anónimas**, que son útiles cuando necesitas una estructura de datos temporal y no quieres definir un tipo nuevo.
```go
// Struct anónima
var producto struct {
	Nombre string
	Precio float64
}

producto.Nombre = "Laptop"
producto.Precio = 1200.50
```
