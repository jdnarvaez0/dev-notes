---
topic: ""
subtopic: ""
status: "En Progreso" # Opciones: En Progreso, Completado, Repasar
fecha_creacion: "2025-09-13"
relacionado_con: ""
---

# Concepto: 01 - Arrays

## 📖 Apuntes

Los **arrays** en Go son estructuras de datos que almacenan una colección de elementos del mismo tipo en una secuencia de memoria contigua. A diferencia de las slices, los arrays tienen un tamaño fijo que se debe definir en el momento de su declaración y no se puede cambiar.

### Declaración y Inicialización

```go
var nombreArray [tamano] tipo
```

Puedes declarar e inicializar un array de varias maneras:

1. **Declarar y luego asignar valores**:
```go
var numeros [5]int // Declara un array de 5 enteros, todos inicializados a 0
numeros[0] = 10
numeros[1] = 20
// ...
```

**Declarar e inicializar en la misma línea**:
```go
numeros := [5]int{1, 2, 3, 4, 5}
```

**Dejar que Go infiera el tamaño**:
```go
numeros := [...]int{10, 20, 30} // Go calcula que el tamaño es 3
```

### Métodos 
- **Longitud**: Para obtener la longitud de un array, utiliza la función `len()`.
```go
numeros := [5]int{1, 2, 3, 4, 5}
fmt.Println(len(numeros)) // Imprime 5
```

- **Iteración (Recorrer el array)**: El bucle `for` es la forma más común de recorrer un array.
```go
for i := 0; i < len(numeros); i++ {
    fmt.Println(numeros[i])
}
```

También puedes usar el bucle `for...range`, que es más idiomático en Go y te da tanto el índice como el valor de cada elemento.
```go
for indice, valor := range numeros {
	fmt.Printf("Índice: %d, Valor: %d\n", indice, valor)
}
```
## 💻 Código de Ejemplo

```go
// Escribe tu código de ejemplo aquí
```