---
topic: ""
subtopic: ""
status: "En Progreso" # Opciones: En Progreso, Completado, Repasar
fecha_creacion: "2025-09-12"
relacionado_con: ""
---

# Concepto: 03 - Valores Zero

## 📖 Apuntes

En Go, cada tipo de dato tiene un **valor cero** por defecto. Esto significa que cuando declaras una variable sin asignarle un valor inicial, Go la inicializa automáticamente con un valor predeterminado, eliminando así errores comunes que se encuentran en otros lenguajes.

#### Tipos de Datos y Sus Valores Cero
- **Tipos Numéricos**: Los tipos numéricos (como `int`, `float64` y `uint`) se inicializan en **`0`**.
```go
var edad int          // valor cero es 0
var precio float64    // valor cero es 0.0
```

- **Booleanos**: El tipo `bool` se inicializa en **`false`**.
```go
var esActivo bool     // valor cero es false
```

- **Strings**: El tipo `string` se inicializa como una **cadena vacía (`""`)**.
```go
var nombre string     // valor cero es ""
```

- **Punteros y Referencias**: Los punteros, slices, maps, channels y funciones se inicializan en **`nil`**, que significa que no apuntan a nada.
```go
var p *int            // valor cero es nil
var lista []string    // valor cero es nil
var mapa map[string]int // valor cero es nil
```
## 💻 Código de Ejemplo

```go
// Escribe tu código de ejemplo aquí
```