---
topic: Fundamentos
subtopic: Slices
status: En Progreso
fecha_creacion: 2025-09-13
relacionado_con: Golang
---

# Concepto: 02 - Slices

## 📖 Apuntes

Un **slice** en Go es una abstracción sobre un **array** que proporciona una interfaz más flexible y poderosa. No tienen un tamaño fijo, lo que les permite crecer o encogerse dinámicamente.

| Property   | Description                           | Example       |
| ---------- | ------------------------------------- | ------------- |
| Length     | Number of elements                    | `len(slice)`  |
| Capacity   | Maximum elements without reallocation | `cap(slice)`  |
| Zero Value | Empty slice with nil pointer          | `var s []int` |

### 1. Declaración y Creación

Puedes crear un slice de varias maneras:

- **Con `make()`:** Para crear un slice de un tipo específico con un tamaño inicial y una capacidad opcional.
    - **Sintaxis:** `make([]tipo, longitud, capacidad)`
    - **Ejemplo:** `s := make([]int, 5, 10)` crea un slice de enteros con 5 elementos iniciales (cero-valor) y una capacidad de 10. La capacidad es el tamaño del array subyacente.
```go
// Crear un slice de 5 enteros con capacidad de 10
s := make([]int, 5, 10)
```
- **Literal de slice:** Para crear e inicializar un slice con valores específicos.
    - **Ejemplo:** `s := []int{1, 2, 3, 4, 5}`

```go
// Crear un slice de enteros con valores predefinidos
s := []int{1, 2, 3, 4, 5}
```
- **A partir de un array o slice existente:** Para crear un sub-slice.
    
    - **Sintaxis:** `slice[bajo:alto]` (inclusive en `bajo`, exclusivo en `alto`).
    - **Ejemplo:** `a := [5]int{1, 2, 3, 4, 5}` y `s := a[1:4]` crea un slice `s` con los elementos `[2, 3, 4]`.
```go
a := [5]int{1, 2, 3, 4, 5}
// Crear un slice que incluye los elementos del índice 1 al 3 (el 4 no se incluye)
s := a[1:4]
```
## 💻 Código de Ejemplo

```go
// Escribe tu código de ejemplo aquí
```