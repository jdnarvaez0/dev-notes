---
topic: ""
subtopic: ""
status: "En Progreso" # Opciones: En Progreso, Completado, Repasar
fecha_creacion: "2025-09-13"
relacionado_con: ""
---

# Concepto: 07 - Conversión de tipos

## 📖 Apuntes
La **conversión de tipos** en Go se refiere a la capacidad de convertir un valor de un tipo de dato a otro. A diferencia de otros lenguajes, Go exige que esta conversión sea **explícita**. El compilador no lo hará por ti, lo que te obliga a ser consciente de las posibles pérdidas de datos.

### **¿Para qué sirve?**

La conversión de tipos es esencial cuando necesitas realizar operaciones entre variables de diferentes tipos. Por ejemplo, si tienes un entero (`int`) y un flotante (`float64`), no puedes sumarlos directamente. Go te obligará a convertir uno de ellos para que ambos tengan el mismo tipo

### **¿Cómo se usa?**

La sintaxis para la conversión de tipos es simple: usas el nombre del tipo al que quieres convertir el valor, como si fuera una función.
```go
package main

import "fmt"

func main() {
    var a int = 10
    var b float64 = 5.5

    // Esto causaría un error: fmt.Println(a + b)
    // Debes convertir el int a float64
    resultado := float64(a) + b
    fmt.Println(resultado) // Salida: 15.5

    // O convertir el float64 a int (¡con pérdida de datos!)
    resultado2 := a + int(b) 
    fmt.Println(resultado2) // Salida: 15
}
```

## 💻 Código de Ejemplo

```go
// Escribe tu código de ejemplo aquí
```