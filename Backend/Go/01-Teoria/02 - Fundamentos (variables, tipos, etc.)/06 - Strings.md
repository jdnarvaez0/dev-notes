---
topic: ""
subtopic: ""
status: "En Progreso" # Opciones: En Progreso, Completado, Repasar
fecha_creacion: "2025-09-13"
relacionado_con: ""
---

# Concepto: 06 - Strings

## 📖 Apuntes

Las cadenas de caracteres en Go se dividen en dos tipos: los **String Literals** (cadenas interpretadas) y los **Raw String Literals** (cadenas sin procesar). La principal diferencia radica en cómo manejan los caracteres especiales y de escape

### Raw String Literals
``
Un **raw string literal** es una secuencia de caracteres encerrada entre acentos graves (```
```). La gran ventaja de este tipo de cadena es que su contenido se toma de forma literal. **No se procesan los caracteres de escape** como `\n` (salto de línea), `\t` (tabulación) o `\"` (comillas dobles). Además, pueden abarcar múltiples líneas sin necesidad de usar el carácter de escape para el salto de línea.

Esto lo hace ideal para escribir cadenas que contienen barras invertidas, expresiones regulares, código HTML, JSON o SQL, donde los caracteres de escape podrían ser problemáticos.

```go
package main

import "fmt"

func main() {
    // String literal normal (interpretado)
    // El \n y la \" se procesan
    s := "Hola\nMundo"
    fmt.Println(s)
    // Salida:
    // Hola
    // Mundo
    // Raw string literal (sin procesar)
    // El \n se imprime tal como está
    rawString := `Hola\nMundo`
    fmt.Println(rawString)
    // Salida: Hola\nMundo
    // Raw string con múltiples líneas
    query := `SELECT *
    FROM users
    WHERE id = 1;`
    fmt.Println(query)
    // Salida:
    // SELECT *
    // FROM users
    // WHERE id = 1;
}
```

### Métodos Básicos en Strings

El paquete estándar `strings` de Go es muy útil para manipular cadenas. Aquí tienes algunos de los métodos más comunes que puedes usar.

- **`strings.ToUpper(s)`**: Convierte todos los caracteres de una cadena a mayúsculas.
- **`strings.ToLower(s)`**: Convierte todos los caracteres de una cadena a minúsculas.
- **`strings.Contains(s, substr)`**: Devuelve `true` si la cadena `s` contiene el substring `substr`.
- **`strings.HasPrefix(s, prefix)`**: Devuelve `true` si la cadena `s` comienza con el prefijo dado.
- **`strings.HasSuffix(s, suffix)`**: Devuelve `true` si la cadena `s` termina con el sufijo dado.
- **`strings.ReplaceAll(s, old, new)`**: Reemplaza todas las ocurrencias de una subcadena con otra.
- **`strings.Split(s, sep)`**: Divide una cadena en un slice de subcadenas usando un separador.
- **`strings.Join(a []string, sep string)`**: Concatena los elementos de un slice de cadenas en una sola cadena con un separador.
```go
import (
    "fmt"
    "strings"
)

func main() {
    cadena := "Hello, Go!"
    
    // Convertir a mayúsculas
    upper := strings.ToUpper(cadena)
    fmt.Println(upper) // Salida: HELLO, GO!
    // Verificar si contiene un substring
    contiene := strings.Contains(cadena, "Go")
    fmt.Println(contiene) // Salida: true
    
    // Dividir una cadena
    partes := strings.Split(cadena, ", ")
    fmt.Println(partes) // Salida: [Hello Go!]
    // Unir un slice de cadenas
    unido := strings.Join(partes, " | ")
    fmt.Println(unido) // Salida: Hello | Go!
}
```

## 💻 Código de Ejemplo

```go
// Escribe tu código de ejemplo aquí
```