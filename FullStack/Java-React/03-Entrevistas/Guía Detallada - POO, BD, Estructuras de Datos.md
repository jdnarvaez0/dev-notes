# Programación Orientada a Objetos (POO)

### ¿Qué es la Abstracción?
**Respuesta:** Es el principio de ocultar los detalles complejos de implementación y exponer solo la funcionalidad esencial. Piensa en el control remoto de un televisor: sabes que el botón de "subir volumen" funciona, pero no necesitas conocer el circuito interno que lo hace posible. En POO, logramos esto con clases abstractas e interfaces.

### ¿Qué es el Encapsulamiento?
**Respuesta:** Es la práctica de agrupar los datos (atributos) y los métodos que operan sobre esos datos dentro de una sola unidad (una clase). Se usa para proteger la integridad de los datos, restringiendo el acceso directo a ellos. Esto se logra declarando los atributos como `private` y proveyendo métodos públicos (`getters` y `setters`) para acceder a ellos de forma controlada.

```java
public class Coche {
    private int velocidad; // Atributo encapsulado

    public int getVelocidad() {
        return velocidad;
    }

    public void acelerar(int incremento) {
        if (incremento > 0) {
            this.velocidad += incremento;
        }
    }
}
```

### ¿Qué es la Herencia?
**Respuesta:** Es un mecanismo que permite a una clase (clase hija o subclase) heredar atributos y métodos de otra clase (clase padre o superclase). Fomenta la reutilización de código y crea una jerarquía de clases. Se usa la palabra clave `extends`.

```java
public class Animal {
    public void comer() {
        System.out.println("Este animal come.");
    }
}

public class Perro extends Animal { // Perro hereda de Animal
    public void ladrar() {
        System.out.println("Guau!");
    }
}
```

### ¿Qué es el Polimorfismo?
**Respuesta:** Significa "muchas formas". Es la capacidad de un objeto para tomar muchas formas. En la práctica, permite que una variable de tipo superclase haga referencia a un objeto de una subclase. El polimorfismo se manifiesta principalmente de dos maneras:
1.  **Sobrescritura de métodos (Runtime Polymorphism):** Una subclase proporciona una implementación específica de un método que ya está definido en su superclase. Se usa la anotación `@Override`.
2.  **Sobrecarga de métodos (Compile-time Polymorphism):** Una clase tiene múltiples métodos con el mismo nombre pero con diferentes parámetros (diferente número o tipo).

```java
// Sobrescritura
public class Gato extends Animal {
    @Override
    public void comer() { // Implementación específica para Gato
        System.out.println("Este gato come pescado.");
    }
}

// Uso del polimorfismo
Animal miAnimal = new Gato(); // Variable de tipo Animal, objeto de tipo Gato
miAnimal.comer(); // Llama al método de Gato -> "Este gato come pescado."
```

### ¿Clase Abstracta vs. Interfaz?
| Característica | Clase Abstracta | Interfaz |
| :--- | :--- | :--- |
| **Métodos** | Puede tener métodos abstractos y concretos (con implementación). | Antes de Java 8, solo métodos abstractos. Ahora puede tener `default` y `static` (con implementación). |
| **Atributos** | Puede tener cualquier tipo de atributo (final, non-final, static, etc.). | Solo constantes (`public static final`). |
| **Herencia** | Una clase solo puede heredar de **una** clase abstracta. | Una clase puede implementar **múltiples** interfaces. |
| **Constructor** | Tiene constructor (se llama cuando se crea una instancia de una subclase). | No tiene constructor. |
| **Cuándo usar** | Cuando quieres proveer una implementación base común que las subclases pueden compartir. | Cuando quieres definir un "contrato" que varias clases no relacionadas deben cumplir. |

---

# Bases de Datos

### ¿Qué es la normalización y por qué es importante?
**Respuesta:** Es el proceso de organizar los datos en una base de datos relacional para minimizar la redundancia y mejorar la integridad de los datos. Evita anomalías de inserción, actualización y borrado.
*   **1NF (Primera Forma Normal):** Asegura que la tabla no tenga columnas repetitivas y que cada celda contenga un único valor.
*   **2NF (Segunda Forma Normal):** Requiere que la tabla esté en 1NF y que todos los atributos no clave dependan completamente de la clave primaria.
*   **3NF (Tercera Forma Normal):** Requiere 2NF y que los atributos no clave no dependan de otros atributos no clave (eliminar dependencias transitivas).

### ¿Qué es un índice y cómo funciona?
**Respuesta:** Es una estructura de datos especial que el motor de la base de datos puede usar para encontrar registros mucho más rápido. Funciona de manera similar al índice de un libro. Cuando se crea un índice en una columna, la base de datos crea una estructura de datos (generalmente un Árbol B+) que contiene los valores de la columna y punteros a las filas correspondientes.
*   **Ventaja:** Acelera drásticamente las consultas `SELECT` con cláusulas `WHERE`.
*   **Desventaja:** Ralentiza las operaciones de escritura (`INSERT`, `UPDATE`, `DELETE`) porque el índice también debe ser actualizado. Ocupa espacio adicional en disco.

### ¿Qué son los niveles de aislamiento de transacciones?
**Respuesta:** Definen el grado en que una transacción debe estar aislada de las modificaciones de datos realizadas por otras transacciones. Los niveles estándar son:
1.  **Read Uncommitted:** El más bajo. Permite "lecturas sucias" (una transacción puede leer cambios no confirmados de otra).
2.  **Read Committed:** Evita lecturas sucias. Una transacción solo ve los cambios que han sido confirmados. Es el default en muchas BD (PostgreSQL, Oracle).
3.  **Repeatable Read:** Asegura que si una transacción lee una fila varias veces, obtendrá el mismo resultado. Evita "lecturas no repetibles", pero puede sufrir de "lecturas fantasma". Es el default en MySQL.
4.  **Serializable:** El más alto. Aísla completamente las transacciones. Es como si se ejecutaran en serie, una después de la otra. Evita todos los problemas de concurrencia, pero es el más lento.

### ¿Cuándo usarías una base de datos SQL vs. una NoSQL?
**Respuesta:**
*   **Usa SQL si:**
    *   Tus datos son altamente estructurados y relacionales.
    *   Necesitas garantías transaccionales fuertes (ACID es un requisito indispensable, como en sistemas bancarios).
    *   La consistencia de los datos es tu máxima prioridad.
*   **Usa NoSQL si:**
    *   Tus datos son semi-estructurados o no estructurados.
    *   Necesitas alta escalabilidad horizontal (distribuir la carga en muchos servidores).
    *   La velocidad de escritura y lectura es más importante que la consistencia estricta (modelo BASE: Basically Available, Soft state, Eventual consistency).
    *   El esquema de tus datos cambia con frecuencia.

---

# Estructuras de Datos (con ejemplos en Java)

### ¿Diferencia entre `ArrayList` y `LinkedList`?
**Respuesta:** Ambas son implementaciones de la interfaz `List`.
*   **`ArrayList`:** Usa un array dinámico internamente.
    *   **Pros:** Acceso a elementos por índice es muy rápido: O(1).
    *   **Cons:** Añadir o quitar elementos en medio de la lista es lento: O(n), porque requiere desplazar los elementos posteriores.
*   **`LinkedList`:** Usa una lista doblemente enlazada (cada nodo apunta al anterior y al siguiente).
    *   **Pros:** Añadir o quitar elementos en cualquier posición es muy rápido: O(1), si ya tienes una referencia al nodo.
    *   **Cons:** Acceso a un elemento por índice es lento: O(n), porque debe recorrer la lista desde el principio o el final.

**¿Cuándo usar cuál?**
*   Usa `ArrayList` si principalmente vas a leer datos o añadir elementos al final.
*   Usa `LinkedList` si vas a añadir y quitar elementos frecuentemente en cualquier parte de la lista.

### ¿Cómo funciona un `HashMap` internamente?
**Respuesta:** Un `HashMap` utiliza un array (llamado tabla de hash) y una función `hashCode()`.
1.  Cuando insertas un par `(clave, valor)`, se calcula el `hashCode()` de la clave.
2.  Este hash se usa para determinar un índice en el array donde se almacenará el valor.
3.  **Colisiones:** Si dos claves diferentes producen el mismo índice, los elementos se almacenan en una estructura secundaria en ese "bucket" (generalmente una lista enlazada). A partir de Java 8, si la lista crece demasiado, se convierte en un árbol rojo-negro para mantener el rendimiento en O(log n) en el peor de los casos, en lugar de O(n).
El rendimiento promedio para `get()` y `put()` es O(1).

### ¿Qué es un Árbol Binario de Búsqueda (BST)?
**Respuesta:** Es una estructura de datos de tipo árbol donde cada nodo tiene como máximo dos hijos (izquierdo y derecho). Cumple la siguiente propiedad: para cualquier nodo, todos los valores en su subárbol izquierdo son menores que el valor del nodo, y todos los valores en su subárbol derecho son mayores.
*   **Ventaja:** Permite búsquedas, inserciones y eliminaciones eficientes, con una complejidad de tiempo promedio de O(log n).
*   **Desventaja:** En el peor de los casos (si el árbol se desbalancea y parece una lista enlazada), el rendimiento puede degradarse a O(n). Para solucionar esto, existen árboles auto-balanceables como los árboles AVL o Rojo-Negro.

```java
class Node {
    int key;
    Node left, right;
    // ... constructor
}

public Node search(Node root, int key) {
    if (root == null || root.key == key) {
        return root;
    }
    if (root.key < key) {
        return search(root.right, key);
    }
    return search(root.left, key);
}
```
