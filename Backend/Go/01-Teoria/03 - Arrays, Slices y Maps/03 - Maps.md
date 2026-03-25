---
topic: ""
subtopic: ""
status: "En Progreso" # Opciones: En Progreso, Completado, Repasar
fecha_creacion: "2025-09-13"
relacionado_con: ""
---

# Concepto: 03 - Maps

## 📖 Apuntes

Un **map** en Go es una estructura de datos que asocia **claves** con **valores**. Es similar a un diccionario en Python, un hash table o un objeto en JavaScript. La principal característica de un mapa es su capacidad para almacenar datos de forma no ordenada, permitiendo un acceso y búsqueda muy rápidos a los valores a través de sus claves.

## Características clave de los Maps

- **No ordenados**: Los elementos en un map no tienen un orden específico. La iteración sobre un mapa no garantiza que los elementos se devuelvan en el mismo orden cada vez.
    
- **Claves únicas**: Cada clave en un map debe ser única. Si intentas asignar un valor a una clave que ya existe, el valor anterior será sobrescrito.
    
- **Tipo de dato de la clave**: Las claves de un map pueden ser de cualquier tipo de dato que sea **comparable**, como `int`, `string`, `bool`, y punteros. Los slices, maps y funciones no pueden usarse como claves porque no son comparables.
    
- **Tipo de dato del valor**: Los valores pueden ser de cualquier tipo de dato, incluso otros maps, slices o structs.

## Cómo usar Maps en Go

### 1. Declaración y Creación

La forma más común de crear un map es con la función `make()`.
```go
// Sintaxis: make(map[tipoDeClave]tipoDeValor)
edades := make(map[string]int) // Crea un map donde las claves son strings y los valores son enteros
```

También puedes usar una literal de map para declarar e inicializar un map con valores.
```go
productos := map[string]float64{
    "manzana": 1.5,
    "banana": 0.75,
    "naranja": 1.2,
}
```

### 2. Operaciones básicas

- **Agregar o actualizar elementos**: Simplemente usa la notación de corchetes.
```go
edades["Ana"] = 30
edades["Juan"] = 25
```

- **Acceder a un valor**: Usa la clave para obtener el valor.
```go
edadDeJuan := edades["Juan"] // edadDeJuan será 25
fmt.Println(edadDeJuan)
```

- **Comprobar la existencia de una clave**: Go tiene un patrón de retorno de dos valores para esta operación, que devuelve el valor y un booleano que indica si la clave existe.
```go
valor, existe := edades["Pedro"]
if existe {
    fmt.Println("La edad de Pedro es:", valor)
} else {
    fmt.Println("Pedro no se encuentra en el map")
}
```

- **Eliminar un elemento**: Usa la función `delete()`.
```go
delete(edades, "Juan")
```

- **Recorrer un map**: Puedes iterar sobre las claves y valores de un map usando un bucle `for...range`.
```go
for clave, valor := range productos {
    fmt.Printf("Producto: %s, Precio: %.2f\n", clave, valor)
}
```
## 💻 Código de Ejemplo

```go
// Escribe tu código de ejemplo aquí
```