## 🗑️ ¿Qué Es y Qué Hace el Garbage Collector (GC)?

El **Garbage Collector** es el componente del _runtime_ de Go encargado de **gestionar automáticamente la memoria del _heap_**. Su tarea principal es **identificar y reclamar la memoria** que ya no está en uso por el programa, liberándola para futuras asignaciones.

En esencia, el GC permite que los programadores se concentren en la lógica del negocio sin tener que preocuparse por liberar memoria manualmente, lo cual reduce drásticamente los errores comunes como las fugas de memoria (_memory leaks_) o el acceso a memoria ya liberada.

### Tarea Principal del GC

La única tarea del GC es responder a la pregunta: **"¿Se puede acceder a este bloque de memoria desde algún punto del programa en ejecución?"**

1. **Memoria Alcanzable (_Reachable_):** Si la memoria está vinculada a una variable activa (o a través de una cadena de punteros que se originan en el _stack_ o registros de CPU), **se mantiene**.
2. **Memoria Inalcanzable (_Unreachable_):** Si no hay forma de que el programa acceda a un bloque de memoria (la variable o puntero que lo referenciaba ya no existe), esa memoria se considera "basura" y es **reclamada** por el GC.
## 🎨 El Diseño del GC de Go: _Mark-and-Sweep_ Tricolor

El GC de Go utiliza un algoritmo sofisticado de **"marcar y barrer" (Mark-and-Sweep)** que está diseñado para tener un **tiempo de pausa (pause time) mínimo**.

### 1. Concurrencia y Paralelismo

A diferencia de muchos GC antiguos que detenían todo el programa (_Stop-The-World_) para recolectar basura, el GC de Go es:

- **Concurrente:** El GC se ejecuta al mismo tiempo que tu programa (_goroutines_). Esto significa que la aplicación sigue ejecutándose mientras la mayor parte del trabajo de recolección se lleva a cabo.
    
- **Diseñado para Pausas Mínimas:** Los pocos momentos en los que el programa se detiene son extremadamente cortos (a menudo en el orden de microsegundos), lo que hace que Go sea ideal para sistemas de baja latencia y alta concurrencia.
### 2. El Modelo _Tri-Color_ (Tres Colores)

El GC utiliza este modelo para rastrear los objetos en el _heap_ durante el ciclo de recolección:

- **⚪ Blanco (_White_):** Objetos que aún no han sido visitados. Estos son candidatos a ser **basura** (ser barridos y liberados).
- **🟤​ Gris (_Gray_):** Objetos que han sido visitados y marcados como **alcanzables**, pero sus referencias (punteros) aún no han sido exploradas por el GC.
- **⚫ Negro (_Black_):** Objetos que han sido visitados, marcados como **alcanzables**, y **todas sus referencias** han sido exploradas. Estos objetos son seguros y se conservan.
### El Ciclo del GC

1. **Mark (Marcar):** El GC comienza a trazar todos los objetos alcanzables desde las variables raíz (_stack_, registros). Los objetos encontrados pasan de **Blanco** a **Gris** y luego a **Negro** a medida que se exploran sus referencias.
2. **Sweep (Barrido):** Una vez que el marcado concurrente ha terminado, el GC barre la memoria, liberando todos los objetos que quedaron en color **Blanco**.
## 📈 ¿Qué Puedes Hacer como Programador Go?

Aunque el GC hace un trabajo excelente, como desarrollador puedes ayudarlo a trabajar mejor, lo cual se traduce en un mejor rendimiento de tu aplicación:

1. **Minimiza las Asignaciones en el _Heap_**: Usa el _Stack_ tanto como sea posible. Como vimos, evita que las variables "escapen" de sus funciones si no es necesario.
2. **Reutiliza Memoria:** Siempre que sea posible, preasigna o reutiliza _slices_ grandes en lugar de crear nuevas continuamente.
3. **Tamaño del _Heap_**: Go utiliza una variable de entorno clave, **`GOGC`**, que controla cuándo se activa el GC. Por defecto, el GC se activa cuando el tamaño del _heap_ ha crecido el doble (100%) desde la última recolección. Si ves problemas de rendimiento, ajustar este valor puede ser una solución avanzada.