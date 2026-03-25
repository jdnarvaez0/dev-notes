## 🎯 El Objetivo de Punteros con Structs en Go

### 1. Eficiencia de Memoria y Rendimiento (El Motivo Principal)

Cuando defines una _struct_, esta puede ser grande, conteniendo muchos campos (incluso otras _structs_ anidadas).

- **Sin Puntero (Paso por Valor):** Si pasas una _struct_ grande a una función sin usar un puntero, Go **crea una copia completa** de toda la _struct_ en la memoria. Esto consume tiempo del procesador y memoria RAM.
- **Con Puntero (Paso por Referencia):** Si pasas un **puntero** a la _struct_, Go solo copia la **dirección de memoria** (que es un pequeño número, típicamente de 8 bytes en arquitecturas de 64 bits). Esto es **muchísimo más rápido y eficiente** con estructuras grandes. En resumen: Evita copiar bloques grandes de datos.
### 2. Permitir la Modificación (Mutación)

Las funciones en Go reciben argumentos **por valor** (hacen una copia). Si quieres que una función o un método **modifique** el estado de una _struct_ (cambie el valor de uno de sus campos), **debes** pasar un puntero a esa _struct_.

- Si la función recibe la _struct_ normal, solo modifica la copia, y la _struct_ original permanece sin cambios.
    
- Si la función recibe un **puntero** a la _struct_, está accediendo a la **ubicación de memoria original** y, por lo tanto, puede cambiar sus campos permanentemente.
### 3. Mecanismo Clave para _Method Receivers_

En Go, la práctica estándar para definir **métodos** (funciones asociadas a una _struct_) es usar un _receiver_ (receptor) de tipo **puntero** (`*T`).

- `func (p *Persona) CambiarNombre(nuevo string)`: Este es el estándar, ya que permite que el método **modifique** los campos de la _struct_.
## ⚙️ ¿Cómo se Usan en Go?

### Creación del Puntero

La forma más común de crear un puntero a una _struct_ y crear la _struct_ al mismo tiempo es usando el operador `&`:
```go
type Cliente struct {
    ID   int
    Nombre string
}

// Inicializamos la struct y obtenemos un puntero a ella con el &
clientePtr := &Cliente{ID: 1, Nombre: "Alice"}
```

También puedes usar la función `new()`:
```go
clientePtr := new(Cliente) // Crea una struct Cliente vacía y retorna un puntero.
clientePtr.ID = 2
clientePtr.Nombre = "Bob"
```

### Acceso a Campos: El Atajo de Go (Shorthand)

Para acceder a un campo de una _struct_ a través de un puntero, técnicamente deberías hacer la **desreferenciación** (`*`) y luego el acceso al campo (`.field`):
```go
fmt.Println((*clientePtr).Nombre) // La forma "larga"
```
**¡Pero Go te da un atajo!** Puedes acceder al campo directamente sin el asterisco de desreferencia:
```go
// Go automáticamente desreferencia el puntero por ti.
fmt.Println(clientePtr.Nombre) // La forma "corta" y común en Go
```
