## 📚 ÍNDICE

1. [[#Programación Orientada a Objetos (POO)]]
2. [[#Bases de Datos Relacionales]]
3. [[#Bases de Datos NoSQL]]
4. [[#Estructuras de Datos]]
5. [[#Algoritmos y Complejidad]]
6. [[#SQL Avanzado]]
7. [[#Diseño de Bases de Datos]]
8. [[#Preguntas de Escenarios]]

---

## Programación Orientada a Objetos (POO)

### 1. ¿Qué es la Programación Orientada a Objetos?

Es un paradigma de programación que organiza el código en **objetos** que combinan datos (atributos) y comportamiento (métodos).

Ventajas:
- código mas **Organizado
- **Reutilizar** código
- **Mantener**

**4 Pilares fundamentales:**

1. **Encapsulamiento**
2. **Herencia**
3. **Polimorfismo**
4. **Abstracción**

---

### 2. ¿Qué es el Encapsulamiento?

Ocultar los detalles internos de un objeto y exponer solo lo necesario mediante una interfaz pública (`getters y setters`)

```java
public class CuentaBancaria {
    private double saldo; // Atributo privado
    
    // Métodos públicos para acceder/modificar
    public double getSaldo() {
        return saldo;
    }
    
    public void depositar(double monto) {
        if (monto > 0) {
            saldo += monto;
        }
    }
    
    public boolean retirar(double monto) {
        if (monto > 0 && monto <= saldo) {
            saldo -= monto;
            return true;
        }
        return false;
    }
}
```

**Ventajas:**

- Control sobre cómo se accede/modifica el estado
- Validación de datos
- Facilita mantenimiento
- Reduce acoplamiento

---

### 3. ¿Qué es la Herencia?

Mecanismo que permite crear nuevas clases basadas en clases existentes, heredando sus atributos y métodos.

java

```java
// Clase padre (superclase)
public class Empleado {
    protected String nombre;
    protected double salario;
    
    public void trabajar() {
        System.out.println(nombre + " está trabajando");
    }
}

// Clase hija (subclase)
public class Desarrollador extends Empleado {
    private String lenguaje;
    
    @Override
    public void trabajar() {
        System.out.println(nombre + " está programando en " + lenguaje);
    }
    
    public void programar() {
        System.out.println("Escribiendo código...");
    }
}
```

**Tipos de herencia:**

- **Simple:** Una clase hereda de una sola clase (Java)
- **Múltiple:** Una clase hereda de varias clases (C++, Python)
- **Multinivel:** A hereda de B, B hereda de C
- **Jerárquica:** Varias clases heredan de una misma clase

**En Java:** Solo herencia simple de clases, pero una clase puede implementar múltiples interfaces.

---

### 4. ¿Qué es el Polimorfismo?

Capacidad de un objeto de tomar muchas formas. Permite que objetos de diferentes clases sean tratados como objetos de una clase común.

**Tipos:**

**a) Polimorfismo en tiempo de compilación (Sobrecarga - Overloading):**

java

```java
public class Calculadora {
    public int sumar(int a, int b) {
        return a + b;
    }
    
    public double sumar(double a, double b) {
        return a + b;
    }
    
    public int sumar(int a, int b, int c) {
        return a + b + c;
    }
}
```

**b) Polimorfismo en tiempo de ejecución (Sobrescritura - Overriding):**

java

```java
public abstract class Animal {
    public abstract void hacerSonido();
}

public class Perro extends Animal {
    @Override
    public void hacerSonido() {
        System.out.println("Guau guau");
    }
}

public class Gato extends Animal {
    @Override
    public void hacerSonido() {
        System.out.println("Miau miau");
    }
}

// Uso
Animal miAnimal = new Perro(); // Polimorfismo
miAnimal.hacerSonido(); // "Guau guau"
miAnimal = new Gato();
miAnimal.hacerSonido(); // "Miau miau"
```

---

### 5. ¿Qué es la Abstracción?

Ocultar los detalles de implementación y mostrar solo la funcionalidad esencial.

**Se implementa mediante:**

- **Clases abstractas:** Pueden tener métodos abstractos y concretos
- **Interfaces:** Solo métodos abstractos (antes de Java 8)

java

```java
// Clase abstracta
public abstract class FiguraGeometrica {
    protected String color;
    
    // Método abstracto (sin implementación)
    public abstract double calcularArea();
    
    // Método concreto
    public void establecerColor(String color) {
        this.color = color;
    }
}

public class Circulo extends FiguraGeometrica {
    private double radio;
    
    @Override
    public double calcularArea() {
        return Math.PI * radio * radio;
    }
}

// Interfaz
public interface Dibujable {
    void dibujar();
    void mover(int x, int y);
}

public class Rectangulo extends FiguraGeometrica implements Dibujable {
    private double ancho, alto;
    
    @Override
    public double calcularArea() {
        return ancho * alto;
    }
    
    @Override
    public void dibujar() {
        System.out.println("Dibujando rectángulo");
    }
    
    @Override
    public void mover(int x, int y) {
        System.out.println("Moviendo a (" + x + ", " + y + ")");
    }
}
```

---

### 6. ¿Diferencia entre Clase Abstracta e Interfaz?

|Clase Abstracta|Interfaz|
|---|---|
|Puede tener métodos abstractos y concretos|Solo métodos abstractos (Java < 8)|
|Puede tener atributos de instancia|Solo constantes (public static final)|
|Puede tener constructores|NO puede tener constructores|
|Herencia simple (extends)|Implementación múltiple (implements)|
|Modificadores: public, protected, private|Métodos públicos por defecto|
|Representa una relación "ES UN"|Representa una capacidad "PUEDE HACER"|

**Cuándo usar cada uno:**

- **Clase abstracta:** Cuando las clases hijas comparten código común
- **Interfaz:** Cuando quieres definir un contrato que muchas clases no relacionadas pueden implementar

java

```java
// Ejemplo de cuándo usar cada uno
abstract class Vehiculo { // ES UN vehículo
    protected String marca;
    
    public abstract void acelerar();
    
    public void frenar() { // Código común
        System.out.println("Frenando...");
    }
}

interface Volador { // PUEDE volar
    void despegar();
    void aterrizar();
}

interface Acuatico { // PUEDE navegar
    void navegar();
}

class Avion extends Vehiculo implements Volador {
    // Implementación
}

class Barco extends Vehiculo implements Acuatico {
    // Implementación
}

class HidroAvion extends Vehiculo implements Volador, Acuatico {
    // Puede volar Y navegar
}
```

---

### 7. ¿Qué es la Composición vs Herencia?

Dos formas de reutilizar código. **La composición generalmente es preferible** (principio "Favor composition over inheritance").

**Herencia:** Relación "ES UN"

java

```java
public class Empleado extends Persona {
    // Un Empleado ES UNA Persona
}
```

**Composición:** Relación "TIENE UN"

java

```java
public class Coche {
    private Motor motor; // Un Coche TIENE UN Motor
    private Rueda[] ruedas;
    
    public void encender() {
        motor.arrancar();
    }
}

public class Motor {
    public void arrancar() {
        System.out.println("Motor arrancado");
    }
}
```

**Ventajas de la Composición:**

- Mayor flexibilidad (cambiar comportamiento en tiempo de ejecución)
- Menos acoplamiento
- No expone detalles internos
- Evita jerarquías profundas de herencia

**Cuándo usar herencia:**

- Relación "ES UN" genuina
- Clases hijas son especializaciones de la clase padre
- Necesitas polimorfismo

---

### 8. ¿Qué son los modificadores de acceso?

|Modificador|Misma Clase|Mismo Paquete|Subclase (otro paquete)|Otros|
|---|---|---|---|---|
|**private**|✅|❌|❌|❌|
|**default** (sin modificador)|✅|✅|❌|❌|
|**protected**|✅|✅|✅|❌|
|**public**|✅|✅|✅|✅|

java

```java
public class Ejemplo {
    private int privado;        // Solo en esta clase
    int porDefecto;             // Solo en este paquete
    protected int protegido;    // Paquete + subclases
    public int publico;         // Acceso total
}
```

---

### 9. ¿Qué es el acoplamiento y la cohesión?

**Acoplamiento:** Grado de dependencia entre clases.

- **Bajo acoplamiento:** ✅ Las clases son independientes, fáciles de modificar
- **Alto acoplamiento:** ❌ Las clases dependen mucho unas de otras, cambios difíciles

**Cohesión:** Grado en que los elementos de una clase están relacionados.

- **Alta cohesión:** ✅ La clase tiene una única responsabilidad bien definida
- **Baja cohesión:** ❌ La clase hace muchas cosas no relacionadas

**Objetivo:** **Bajo acoplamiento + Alta cohesión**

java

```java
// ❌ ALTA cohesión pero ALTO acoplamiento
public class ProcesadorPedidos {
    private MySQLDatabase db = new MySQLDatabase(); // Acoplado a MySQL
    
    public void procesar(Pedido pedido) {
        db.guardar(pedido);
    }
}

// ✅ ALTA cohesión y BAJO acoplamiento
public class ProcesadorPedidos {
    private Database db; // Abstracción
    
    public ProcesadorPedidos(Database db) {
        this.db = db; // Inyección de dependencias
    }
    
    public void procesar(Pedido pedido) {
        db.guardar(pedido);
    }
}
```

---

### 10. ¿Qué es el polimorfismo paramétrico (Generics)?

Permite escribir código que funciona con diferentes tipos sin perder type-safety.

java

```java
// Sin Generics (Java antiguo)
public class Caja {
    private Object contenido;
    
    public void guardar(Object obj) {
        contenido = obj;
    }
    
    public Object obtener() {
        return contenido; // Necesita casting
    }
}

Caja caja = new Caja();
caja.guardar("Hola");
String texto = (String) caja.obtener(); // Casting manual

// Con Generics
public class Caja<T> {
    private T contenido;
    
    public void guardar(T obj) {
        contenido = obj;
    }
    
    public T obtener() {
        return contenido; // No necesita casting
    }
}

Caja<String> caja = new Caja<>();
caja.guardar("Hola");
String texto = caja.obtener(); // Type-safe
```

**Generics con límites:**

java

```java
// Solo acepta tipos que extiendan Number
public class CalculadoraGenerica<T extends Number> {
    public double sumar(T a, T b) {
        return a.doubleValue() + b.doubleValue();
    }
}
```

---

## Bases de Datos Relacionales

### 11. ¿Qué es una Base de Datos Relacional?

Sistema que organiza datos en **tablas** (relaciones) con **filas** (registros) y **columnas** (atributos), relacionadas entre sí mediante **claves**.

**Características:**
	
- Estructura fija (esquema)
- Datos estructurados
- Lenguaje SQL
- Transacciones ACID
- Relaciones entre tablas

**Ejemplos:** MySQL, PostgreSQL, Oracle, SQL Server

---

### 12. ¿Qué es una Clave Primaria (Primary Key)?

Columna o conjunto de columnas que **identifican únicamente** cada fila en una tabla.

**Características:**

- **Única:** No puede haber valores duplicados
- **No nula:** No puede ser NULL
- **Inmutable:** No debería cambiar
- Una tabla solo puede tener UNA clave primaria

sql

```sql
CREATE TABLE usuarios (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    nombre VARCHAR(100)
);

-- O definirla al final
CREATE TABLE pedidos (
    pedido_id INT,
    fecha DATE,
    PRIMARY KEY (pedido_id)
);

-- Clave primaria compuesta
CREATE TABLE detalle_pedido (
    pedido_id INT,
    producto_id INT,
    cantidad INT,
    PRIMARY KEY (pedido_id, producto_id)
);
```

---

### 13. ¿Qué es una Clave Foránea (Foreign Key)?

Columna que establece una **relación** con la clave primaria de otra tabla.

**Propósito:**

- Mantener **integridad referencial**
- Garantizar que los datos relacionados existan
- Definir relaciones entre tablas

sql

```sql
CREATE TABLE categorias (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100)
);

CREATE TABLE productos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(200),
    categoria_id INT,
    FOREIGN KEY (categoria_id) REFERENCES categorias(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);
```

**Acciones de integridad referencial:**

- `CASCADE`: Propaga el cambio/eliminación
- `SET NULL`: Establece NULL
- `RESTRICT`: Impide la operación
- `NO ACTION`: Similar a RESTRICT

---

### 14. ¿Tipos de relaciones entre tablas?

**1. Uno a Uno (1:1):** Un registro en A se relaciona con exactamente un registro en B.

sql

```sql
CREATE TABLE personas (
    id INT PRIMARY KEY,
    nombre VARCHAR(100)
);

CREATE TABLE pasaportes (
    id INT PRIMARY KEY,
    numero VARCHAR(50),
    persona_id INT UNIQUE, -- UNIQUE garantiza 1:1
    FOREIGN KEY (persona_id) REFERENCES personas(id)
);
```

**2. Uno a Muchos (1:N):** Un registro en A se relaciona con múltiples registros en B.

sql

```sql
CREATE TABLE clientes (
    id INT PRIMARY KEY,
    nombre VARCHAR(100)
);

CREATE TABLE pedidos (
    id INT PRIMARY KEY,
    fecha DATE,
    cliente_id INT,
    FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);
-- Un cliente puede tener muchos pedidos
```

**3. Muchos a Muchos (N:M):** Múltiples registros en A se relacionan con múltiples registros en B. **Se necesita una tabla intermedia (tabla puente).**

sql

```sql
CREATE TABLE estudiantes (
    id INT PRIMARY KEY,
    nombre VARCHAR(100)
);

CREATE TABLE cursos (
    id INT PRIMARY KEY,
    nombre VARCHAR(100)
);

-- Tabla intermedia
CREATE TABLE inscripciones (
    estudiante_id INT,
    curso_id INT,
    fecha_inscripcion DATE,
    PRIMARY KEY (estudiante_id, curso_id),
    FOREIGN KEY (estudiante_id) REFERENCES estudiantes(id),
    FOREIGN KEY (curso_id) REFERENCES cursos(id)
);
```

---

### 15. ¿Qué es la Normalización?

Proceso de organizar datos para **reducir redundancia** y **mejorar integridad**.

**Formas Normales:**

**1NF (Primera Forma Normal):**

- Cada columna contiene valores **atómicos** (no divisibles)
- No hay grupos repetidos
- Cada fila es única

sql

```sql
-- ❌ NO está en 1NF
CREATE TABLE pedidos (
    id INT,
    productos VARCHAR(500) -- "Producto1, Producto2, Producto3"
);

-- ✅ SÍ está en 1NF
CREATE TABLE pedidos (
    id INT PRIMARY KEY
);

CREATE TABLE detalle_pedido (
    pedido_id INT,
    producto VARCHAR(100),
    FOREIGN KEY (pedido_id) REFERENCES pedidos(id)
);
```

**2NF (Segunda Forma Normal):**

- Cumple 1NF
- No hay dependencias parciales (todos los atributos no clave dependen de TODA la clave primaria)

sql

```sql
-- ❌ NO está en 2NF
CREATE TABLE inscripciones (
    estudiante_id INT,
    curso_id INT,
    nombre_estudiante VARCHAR(100), -- Depende solo de estudiante_id
    nombre_curso VARCHAR(100),       -- Depende solo de curso_id
    PRIMARY KEY (estudiante_id, curso_id)
);

-- ✅ SÍ está en 2NF
CREATE TABLE estudiantes (
    id INT PRIMARY KEY,
    nombre VARCHAR(100)
);

CREATE TABLE cursos (
    id INT PRIMARY KEY,
    nombre VARCHAR(100)
);

CREATE TABLE inscripciones (
    estudiante_id INT,
    curso_id INT,
    fecha DATE,
    PRIMARY KEY (estudiante_id, curso_id),
    FOREIGN KEY (estudiante_id) REFERENCES estudiantes(id),
    FOREIGN KEY (curso_id) REFERENCES cursos(id)
);
```

**3NF (Tercera Forma Normal):**

- Cumple 2NF
- No hay dependencias transitivas (atributos no clave no dependen de otros atributos no clave)

sql

```sql
-- ❌ NO está en 3NF
CREATE TABLE empleados (
    id INT PRIMARY KEY,
    nombre VARCHAR(100),
    departamento_id INT,
    departamento_nombre VARCHAR(100) -- Depende de departamento_id
);

-- ✅ SÍ está en 3NF
CREATE TABLE departamentos (
    id INT PRIMARY KEY,
    nombre VARCHAR(100)
);

CREATE TABLE empleados (
    id INT PRIMARY KEY,
    nombre VARCHAR(100),
    departamento_id INT,
    FOREIGN KEY (departamento_id) REFERENCES departamentos(id)
);
```

---

### 16. ¿Cuándo NO normalizar (Desnormalización)?

A veces, para **mejorar rendimiento**, se desnormaliza intencionalmente.

**Casos:**

- Consultas muy frecuentes que requieren muchos JOINs
- Reportes y análisis (Data Warehouses)
- Cachés de datos calculados

sql

```sql
-- Ejemplo: Agregar campo calculado para evitar JOIN frecuente
CREATE TABLE pedidos (
    id INT PRIMARY KEY,
    cliente_id INT,
    total DECIMAL(10, 2), -- Desnormalizado (se calcula de detalle_pedido)
    FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);
```

---

## SQL Avanzado

### 17. ¿Diferencia entre WHERE y HAVING?

|WHERE|HAVING|
|---|---|
|Filtra **filas** antes de agrupar|Filtra **grupos** después de agrupar|
|No puede usar funciones agregadas|Puede usar funciones agregadas|
|Se ejecuta antes de GROUP BY|Se ejecuta después de GROUP BY|

sql

```sql
-- WHERE: Filtra filas individuales
SELECT departamento, AVG(salario)
FROM empleados
WHERE salario > 30000  -- Filtra empleados con salario > 30k
GROUP BY departamento;

-- HAVING: Filtra grupos
SELECT departamento, AVG(salario) as salario_promedio
FROM empleados
GROUP BY departamento
HAVING AVG(salario) > 50000;  -- Filtra departamentos con promedio > 50k

-- Combinados
SELECT departamento, COUNT(*) as cantidad, AVG(salario) as promedio
FROM empleados
WHERE activo = true              -- Filtra solo empleados activos
GROUP BY departamento
HAVING COUNT(*) > 5;             -- Solo departamentos con más de 5 empleados
```

---

### 18. ¿Qué son las Subconsultas?

Consulta SQL dentro de otra consulta.

**Tipos:**

**a) Subconsulta escalar (devuelve un solo valor):**

sql

```sql
SELECT nombre, salario
FROM empleados
WHERE salario > (SELECT AVG(salario) FROM empleados);
```

**b) Subconsulta de fila (devuelve una fila):**

sql

```sql
SELECT *
FROM empleados
WHERE (departamento_id, salario) = (
    SELECT departamento_id, MAX(salario)
    FROM empleados
    WHERE departamento_id = 5
);
```

**c) Subconsulta de tabla (devuelve múltiples filas/columnas):**

sql

```sql
SELECT nombre
FROM empleados
WHERE departamento_id IN (
    SELECT id
    FROM departamentos
    WHERE ubicacion = 'Madrid'
);
```

**d) Subconsulta correlacionada (referencia tabla externa):**

sql

```sql
SELECT e1.nombre, e1.salario
FROM empleados e1
WHERE e1.salario > (
    SELECT AVG(e2.salario)
    FROM empleados e2
    WHERE e2.departamento_id = e1.departamento_id
);
-- Para cada empleado, compara con el promedio de su departamento
```

---

### 19. ¿Qué son las funciones de ventana (Window Functions)?

Realizan cálculos sobre un conjunto de filas relacionadas **sin colapsar** el resultado.

sql

```sql
-- ROW_NUMBER: Numera filas
SELECT 
    nombre,
    departamento,
    salario,
    ROW_NUMBER() OVER (PARTITION BY departamento ORDER BY salario DESC) as ranking
FROM empleados;

-- RANK: Numera con empates
SELECT 
    nombre,
    salario,
    RANK() OVER (ORDER BY salario DESC) as ranking,
    DENSE_RANK() OVER (ORDER BY salario DESC) as dense_ranking
FROM empleados;

-- LAG/LEAD: Acceder a filas anteriores/siguientes
SELECT 
    fecha,
    ventas,
    LAG(ventas, 1) OVER (ORDER BY fecha) as ventas_dia_anterior,
    LEAD(ventas, 1) OVER (ORDER BY fecha) as ventas_dia_siguiente
FROM ventas_diarias;

-- SUM con ventana deslizante
SELECT 
    fecha,
    ventas,
    SUM(ventas) OVER (
        ORDER BY fecha
        ROWS BETWEEN 2 PRECEDING AND CURRENT ROW
    ) as suma_ultimos_3_dias
FROM ventas_diarias;
```

---

### 20. ¿Qué es una transacción y ACID?

**Transacción:** Secuencia de operaciones que se ejecutan como una unidad indivisible.

sql

```sql
START TRANSACTION;

UPDATE cuentas SET saldo = saldo - 100 WHERE id = 1;
UPDATE cuentas SET saldo = saldo + 100 WHERE id = 2;

-- Si todo está bien
COMMIT;

-- Si algo falla
ROLLBACK;
```

**Propiedades ACID:**

- **Atomicidad:** Todo o nada. Si falla una operación, se revierten todas.
- **Consistencia:** La BD pasa de un estado válido a otro estado válido.
- **Aislamiento (Isolation):** Las transacciones concurrentes no interfieren entre sí.
- **Durabilidad:** Los cambios confirmados persisten incluso si el sistema falla.

---

### 21. ¿Niveles de aislamiento de transacciones?

|Nivel|Dirty Read|Non-Repeatable Read|Phantom Read|
|---|---|---|---|
|**READ UNCOMMITTED**|✅ Permite|✅ Permite|✅ Permite|
|**READ COMMITTED**|❌ Previene|✅ Permite|✅ Permite|
|**REPEATABLE READ**|❌ Previene|❌ Previene|✅ Permite|
|**SERIALIZABLE**|❌ Previene|❌ Previene|❌ Previene|

**Problemas:**

- **Dirty Read:** Leer datos no confirmados de otra transacción
- **Non-Repeatable Read:** Leer el mismo registro dos veces y obtener valores diferentes
- **Phantom Read:** Ejecutar la misma query dos veces y obtener diferentes filas

sql

```sql
-- Establecer nivel de aislamiento
SET TRANSACTION ISOLATION LEVEL READ COMMITTED;
START TRANSACTION;
-- operaciones...
COMMIT;
```

---

### 22. ¿Qué son los índices compuestos?

Índice sobre múltiples columnas.

sql

```sql
CREATE INDEX idx_nombre_apellido ON usuarios(nombre, apellido);

-- ✅ Usa el índice
SELECT * FROM usuarios WHERE nombre = 'Juan' AND apellido = 'Pérez';
SELECT * FROM usuarios WHERE nombre = 'Juan'; -- Usa solo la primera columna

-- ❌ NO usa el índice (no comienza con la primera columna)
SELECT * FROM usuarios WHERE apellido = 'Pérez';
```

**Regla:** El índice compuesto funciona de izquierda a derecha. Solo se aprovecha si la consulta incluye las columnas desde el inicio.

---

## Bases de Datos NoSQL

### 23. ¿Qué son las Bases de Datos NoSQL?

Sistemas de BD que **no usan el modelo relacional** tradicional.

**Características:**

- Esquema flexible o sin esquema
- Escalabilidad horizontal
- Optimizadas para casos de uso específicos
- Eventualmente consistentes (en algunos casos)

**Tipos:**

**1. Documentales (MongoDB, CouchDB):**

json

````json
{
  "_id": "123",
  "nombre": "Juan Pérez",
  "email": "juan@email.com",
  "direcciones": [
    {
      "tipo": "casa",
      "calle": "Calle Mayor 1",
      "ciudad": "Madrid"
    },
    {
      "tipo": "trabajo",
      "calle": "Av. Principal 100"
    }
  ],
  "intereses": ["programación", "música", "viajes"]
}
```

**2. Clave-Valor (Redis, DynamoDB):**
```
"usuario:123" → {"nombre": "Juan", "edad": 30}
"session:abc" → {"user_id": 123, "expires": "2024-12-31"}
```

**3. Columnares (Cassandra, HBase):**
Optimizadas para lectura/escritura de columnas específicas.

**4. Grafos (Neo4j, ArangoDB):**
```
(Juan)-[:AMIGO_DE]->(María)
(Juan)-[:TRABAJA_EN]->(Empresa)
(María)-[:VIVE_EN]->(Madrid)
````

---

### 24. ¿SQL vs NoSQL - Cuándo usar cada uno?

|SQL (Relacional)|NoSQL|
|---|---|
|Datos estructurados|Datos semi/no estructurados|
|Esquema fijo|Esquema flexible|
|ACID garantizado|Eventualmente consistente (CAP)|
|Escalabilidad vertical|Escalabilidad horizontal|
|Relaciones complejas|Datos jerárquicos/desnormalizados|

**Usa SQL cuando:**

- Necesitas transacciones ACID estrictas
- Datos altamente relacionados
- Consultas complejas con JOINs
- Estructura de datos bien definida

**Usa NoSQL cuando:**

- Grandes volúmenes de datos
- Necesitas escalabilidad horizontal
- Esquema cambia frecuentemente
- Datos jerárquicos (JSON, documentos)
- Alta velocidad de escritura

---

### 25. ¿Qué es el Teorema CAP?

En un sistema distribuido, solo puedes garantizar **2 de 3** propiedades:

- **C (Consistency):** Todos los nodos ven los mismos datos al mismo tiempo
- **A (Availability):** El sistema siempre responde (aunque sea con datos antiguos)
- **P (Partition Tolerance):** El sistema funciona aunque fallen comunicaciones entre nodos

**Ejemplos:**

- **MongoDB:** CP (Consistencia + Tolerancia a particiones)
- **Cassandra:** AP (Disponibilidad + Tolerancia a particiones)
- **Sistemas relacionales tradicionales:** CA (pero no distribuidos)

---

## Estructuras de Datos

### 26. ¿Qué es una Lista Enlazada (Linked List)?

Estructura donde cada elemento (nodo) contiene:

- Un valor
- Una referencia al siguiente nodo

java

```java
class Nodo {
    int valor;
    Nodo siguiente;
    
    public Nodo(int valor) {
        this.valor = valor;
        this.siguiente = null;
    }
}

class ListaEnlazada {
    private Nodo cabeza;
    
    public void agregar(int valor) {
        Nodo nuevo = new Nodo(valor);
        if (cabeza == null) {
            cabeza = nuevo;
        } else {
            Nodo actual = cabeza;
            while (actual.siguiente != null) {
                actual = actual.siguiente;
            }
            actual.siguiente = nuevo;
        }
    }
    
    public boolean buscar(int valor) {
        Nodo actual = cabeza;
        while (actual != null) {
            if (actual.valor == valor) return true;
            actual = actual.siguiente;
        }
        return false;
    }
}
```

**Tipos:**

- **Simple:** Cada nodo apunta al siguiente
- **Doble:** Cada nodo apunta al siguiente y anterior
- **Circular:** El último nodo apunta al primero

**Complejidad:**

- Acceso: O(n)
- Búsqueda: O(n)
- Inserción al inicio: O(1)
- Inserción al final: O(n) en lista simple, O(1) con referencia al

Reintentar

QQ

Continuar

último

- Eliminación: O(n)

---

### 27. ¿Qué es un Árbol Binario?

Estructura jerárquica donde cada nodo tiene **máximo 2 hijos** (izquierdo y derecho).

java

```java
class NodoArbol {
    int valor;
    NodoArbol izquierdo;
    NodoArbol derecho;
    
    public NodoArbol(int valor) {
        this.valor = valor;
        this.izquierdo = null;
        this.derecho = null;
    }
}

class ArbolBinario {
    private NodoArbol raiz;
    
    // Inserción (Árbol Binario de Búsqueda)
    public void insertar(int valor) {
        raiz = insertarRecursivo(raiz, valor);
    }
    
    private NodoArbol insertarRecursivo(NodoArbol nodo, int valor) {
        if (nodo == null) {
            return new NodoArbol(valor);
        }
        
        if (valor < nodo.valor) {
            nodo.izquierdo = insertarRecursivo(nodo.izquierdo, valor);
        } else if (valor > nodo.valor) {
            nodo.derecho = insertarRecursivo(nodo.derecho, valor);
        }
        
        return nodo;
    }
    
    // Recorrido In-Order (Izquierda - Raíz - Derecha)
    public void inOrder(NodoArbol nodo) {
        if (nodo != null) {
            inOrder(nodo.izquierdo);
            System.out.print(nodo.valor + " ");
            inOrder(nodo.derecho);
        }
    }
    
    // Recorrido Pre-Order (Raíz - Izquierda - Derecha)
    public void preOrder(NodoArbol nodo) {
        if (nodo != null) {
            System.out.print(nodo.valor + " ");
            preOrder(nodo.izquierdo);
            preOrder(nodo.derecho);
        }
    }
    
    // Recorrido Post-Order (Izquierda - Derecha - Raíz)
    public void postOrder(NodoArbol nodo) {
        if (nodo != null) {
            postOrder(nodo.izquierdo);
            postOrder(nodo.derecho);
            System.out.print(nodo.valor + " ");
        }
    }
}
```

**Tipos de Árboles Binarios:**

**1. Árbol Binario de Búsqueda (BST):**

- Subárbol izquierdo: valores menores
- Subárbol derecho: valores mayores
- Búsqueda: O(log n) promedio, O(n) peor caso

**2. Árbol AVL:**

- BST auto-balanceado
- Diferencia de altura entre subárboles ≤ 1
- Todas las operaciones: O(log n) garantizado

**3. Árbol Rojo-Negro:**

- BST auto-balanceado con reglas de coloreo
- Todas las operaciones: O(log n) garantizado
- Usado en TreeMap y TreeSet de Java

---

### 28. ¿Qué es un Heap (Montículo)?

Árbol binario completo que cumple la **propiedad heap**:

- **Max Heap:** Padre ≥ hijos
- **Min Heap:** Padre ≤ hijos

java

```java
class MinHeap {
    private int[] heap;
    private int tamaño;
    private int capacidad;
    
    public MinHeap(int capacidad) {
        this.capacidad = capacidad;
        this.tamaño = 0;
        this.heap = new int[capacidad];
    }
    
    private int padre(int i) { return (i - 1) / 2; }
    private int hijoIzquierdo(int i) { return 2 * i + 1; }
    private int hijoDerecho(int i) { return 2 * i + 2; }
    
    public void insertar(int valor) {
        if (tamaño == capacidad) {
            throw new IllegalStateException("Heap lleno");
        }
        
        heap[tamaño] = valor;
        int indice = tamaño;
        tamaño++;
        
        // Subir (heapify up)
        while (indice != 0 && heap[padre(indice)] > heap[indice]) {
            intercambiar(indice, padre(indice));
            indice = padre(indice);
        }
    }
    
    public int extraerMinimo() {
        if (tamaño == 0) {
            throw new IllegalStateException("Heap vacío");
        }
        
        int minimo = heap[0];
        heap[0] = heap[tamaño - 1];
        tamaño--;
        
        // Bajar (heapify down)
        heapifyDown(0);
        
        return minimo;
    }
    
    private void heapifyDown(int i) {
        int menor = i;
        int izq = hijoIzquierdo(i);
        int der = hijoDerecho(i);
        
        if (izq < tamaño && heap[izq] < heap[menor]) {
            menor = izq;
        }
        
        if (der < tamaño && heap[der] < heap[menor]) {
            menor = der;
        }
        
        if (menor != i) {
            intercambiar(i, menor);
            heapifyDown(menor);
        }
    }
    
    private void intercambiar(int i, int j) {
        int temp = heap[i];
        heap[i] = heap[j];
        heap[j] = temp;
    }
}
```

**Usos:**

- PriorityQueue en Java
- Algoritmo de Dijkstra
- Heap Sort
- Encontrar k elementos más grandes/pequeños

**Complejidad:**

- Insertar: O(log n)
- Extraer mínimo/máximo: O(log n)
- Obtener mínimo/máximo: O(1)

---

### 29. ¿Qué es un Grafo?

Estructura con **nodos (vértices)** conectados por **aristas (edges)**.

**Tipos:**

- **Dirigido:** Las aristas tienen dirección (A → B)
- **No dirigido:** Las aristas no tienen dirección (A — B)
- **Ponderado:** Las aristas tienen peso/costo
- **Conexo:** Existe camino entre cualquier par de nodos

java

````java
// Representación con Lista de Adyacencia
class Grafo {
    private Map<Integer, List<Integer>> listaAdyacencia;
    
    public Grafo() {
        listaAdyacencia = new HashMap<>();
    }
    
    public void agregarVertice(int v) {
        listaAdyacencia.putIfAbsent(v, new ArrayList<>());
    }
    
    public void agregarArista(int origen, int destino) {
        listaAdyacencia.get(origen).add(destino);
        listaAdyacencia.get(destino).add(origen); // Para grafo no dirigido
    }
    
    // BFS (Búsqueda en Anchura)
    public void bfs(int inicio) {
        Set<Integer> visitados = new HashSet<>();
        Queue<Integer> cola = new LinkedList<>();
        
        cola.offer(inicio);
        visitados.add(inicio);
        
        while (!cola.isEmpty()) {
            int vertice = cola.poll();
            System.out.print(vertice + " ");
            
            for (int vecino : listaAdyacencia.get(vertice)) {
                if (!visitados.contains(vecino)) {
                    visitados.add(vecino);
                    cola.offer(vecino);
                }
            }
        }
    }
    
    // DFS (Búsqueda en Profundidad)
    public void dfs(int inicio) {
        Set<Integer> visitados = new HashSet<>();
        dfsRecursivo(inicio, visitados);
    }
    
    private void dfsRecursivo(int vertice, Set<Integer> visitados) {
        visitados.add(vertice);
        System.out.print(vertice + " ");
        
        for (int vecino : listaAdyacencia.get(vertice)) {
            if (!visitados.contains(vecino)) {
                dfsRecursivo(vecino, visitados);
            }
        }
    }
}
```

**Representaciones:**

**1. Lista de Adyacencia:**
```
1 → [2, 3]
2 → [1, 4]
3 → [1, 4]
4 → [2, 3]
```
- Espacio: O(V + E)
- Mejor para grafos dispersos

**2. Matriz de Adyacencia:**
```
  1 2 3 4
1 0 1 1 0
2 1 0 0 1
3 1 0 0 1
4 0 1 1 0
````

- Espacio: O(V²)
- Mejor para grafos densos

---

### 30. ¿Diferencia entre BFS y DFS?

|BFS (Breadth-First Search)|DFS (Depth-First Search)|
|---|---|
|Usa **Cola** (FIFO)|Usa **Pila** (LIFO) o recursión|
|Explora por **niveles**|Explora en **profundidad**|
|Encuentra camino más corto|No garantiza camino más corto|
|Complejidad: O(V + E)|Complejidad: O(V + E)|

**Cuándo usar:**

- **BFS:** Camino más corto, niveles de árbol, conexiones cercanas
- **DFS:** Detectar ciclos, búsqueda completa, backtracking

---

### 31. ¿Qué es un Hash Table (Tabla Hash)?

Estructura que mapea **claves a valores** usando una **función hash**.

java

````java
class HashTableSimple<K, V> {
    private class Entry<K, V> {
        K clave;
        V valor;
        Entry<K, V> siguiente;
        
        Entry(K clave, V valor) {
            this.clave = clave;
            this.valor = valor;
        }
    }
    
    private Entry<K, V>[] tabla;
    private int capacidad;
    private int tamaño;
    
    @SuppressWarnings("unchecked")
    public HashTableSimple(int capacidad) {
        this.capacidad = capacidad;
        this.tabla = new Entry[capacidad];
        this.tamaño = 0;
    }
    
    private int hash(K clave) {
        return Math.abs(clave.hashCode()) % capacidad;
    }
    
    public void put(K clave, V valor) {
        int indice = hash(clave);
        Entry<K, V> actual = tabla[indice];
        
        // Actualizar si la clave ya existe
        while (actual != null) {
            if (actual.clave.equals(clave)) {
                actual.valor = valor;
                return;
            }
            actual = actual.siguiente;
        }
        
        // Insertar nueva entrada al inicio (chaining)
        Entry<K, V> nuevaEntrada = new Entry<>(clave, valor);
        nuevaEntrada.siguiente = tabla[indice];
        tabla[indice] = nuevaEntrada;
        tamaño++;
    }
    
    public V get(K clave) {
        int indice = hash(clave);
        Entry<K, V> actual = tabla[indice];
        
        while (actual != null) {
            if (actual.clave.equals(clave)) {
                return actual.valor;
            }
            actual = actual.siguiente;
        }
        
        return null;
    }
    
    public void remove(K clave) {
        int indice = hash(clave);
        Entry<K, V> actual = tabla[indice];
        Entry<K, V> anterior = null;
        
        while (actual != null) {
            if (actual.clave.equals(clave)) {
                if (anterior == null) {
                    tabla[indice] = actual.siguiente;
                } else {
                    anterior.siguiente = actual.siguiente;
                }
                tamaño--;
                return;
            }
            anterior = actual;
            actual = actual.siguiente;
        }
    }
}
```

**Manejo de Colisiones:**

**1. Chaining (Encadenamiento):**
- Cada posición contiene una lista enlazada
- Múltiples elementos en el mismo índice

**2. Open Addressing (Direccionamiento Abierto):**
- Linear Probing: Buscar siguiente posición libre
- Quadratic Probing: Buscar con saltos cuadráticos
- Double Hashing: Usar segunda función hash

**Complejidad:**
- Get/Put/Remove: O(1) promedio
- Peor caso (muchas colisiones): O(n)

**Factor de Carga:**
```
λ = n / m
n = número de elementos
m = capacidad de la tabla

Si λ > 0.75, redimensionar tabla (rehashing)
````

---

### 32. ¿Qué es un Trie (Árbol de Prefijos)?

Árbol donde cada nodo representa un carácter. Se usa para búsqueda eficiente de strings.

java

```java
class TrieNode {
    Map<Character, TrieNode> hijos;
    boolean esFinPalabra;
    
    public TrieNode() {
        hijos = new HashMap<>();
        esFinPalabra = false;
    }
}

class Trie {
    private TrieNode raiz;
    
    public Trie() {
        raiz = new TrieNode();
    }
    
    // Insertar palabra
    public void insertar(String palabra) {
        TrieNode actual = raiz;
        
        for (char c : palabra.toCharArray()) {
            actual.hijos.putIfAbsent(c, new TrieNode());
            actual = actual.hijos.get(c);
        }
        
        actual.esFinPalabra = true;
    }
    
    // Buscar palabra completa
    public boolean buscar(String palabra) {
        TrieNode nodo = buscarNodo(palabra);
        return nodo != null && nodo.esFinPalabra;
    }
    
    // Buscar prefijo
    public boolean empiezaCon(String prefijo) {
        return buscarNodo(prefijo) != null;
    }
    
    private TrieNode buscarNodo(String str) {
        TrieNode actual = raiz;
        
        for (char c : str.toCharArray()) {
            if (!actual.hijos.containsKey(c)) {
                return null;
            }
            actual = actual.hijos.get(c);
        }
        
        return actual;
    }
    
    // Encontrar todas las palabras con un prefijo
    public List<String> autocompletar(String prefijo) {
        List<String> resultado = new ArrayList<>();
        TrieNode nodo = buscarNodo(prefijo);
        
        if (nodo != null) {
            dfsAutocompletar(nodo, prefijo, resultado);
        }
        
        return resultado;
    }
    
    private void dfsAutocompletar(TrieNode nodo, String prefijo, List<String> resultado) {
        if (nodo.esFinPalabra) {
            resultado.add(prefijo);
        }
        
        for (Map.Entry<Character, TrieNode> entry : nodo.hijos.entrySet()) {
            dfsAutocompletar(entry.getValue(), prefijo + entry.getKey(), resultado);
        }
    }
}
```

**Usos:**

- Autocompletado
- Correctores ortográficos
- Búsqueda de palabras en diccionarios
- Sistemas de enrutamiento IP

**Complejidad:**

- Insertar: O(m), m = longitud de palabra
- Buscar: O(m)
- Espacio: O(ALPHABET_SIZE * m * n)

---

### 33. ¿Qué es una Cola de Prioridad (Priority Queue)?

Estructura donde cada elemento tiene una **prioridad**. El elemento con mayor prioridad se procesa primero.

java

```java
// Usando Heap (implementación interna de Java)
PriorityQueue<Integer> minHeap = new PriorityQueue<>();
PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());

// Con objetos personalizados
class Tarea implements Comparable<Tarea> {
    String nombre;
    int prioridad;
    
    public Tarea(String nombre, int prioridad) {
        this.nombre = nombre;
        this.prioridad = prioridad;
    }
    
    @Override
    public int compareTo(Tarea otra) {
        return Integer.compare(this.prioridad, otra.prioridad);
    }
}

PriorityQueue<Tarea> colaTareas = new PriorityQueue<>();
colaTareas.offer(new Tarea("Baja", 3));
colaTareas.offer(new Tarea("Alta", 1));
colaTareas.offer(new Tarea("Media", 2));

while (!colaTareas.isEmpty()) {
    System.out.println(colaTareas.poll().nombre); // Alta, Media, Baja
}

// Con Comparator personalizado
PriorityQueue<Tarea> cola = new PriorityQueue<>(
    (t1, t2) -> Integer.compare(t2.prioridad, t1.prioridad) // Orden inverso
);
```

**Operaciones:**

- `offer(E e)`: Insertar elemento - O(log n)
- `poll()`: Extraer y eliminar elemento con mayor prioridad - O(log n)
- `peek()`: Ver elemento con mayor prioridad sin eliminar - O(1)

**Usos:**

- Algoritmo de Dijkstra
- Planificación de tareas
- Simulación de eventos
- Merge k sorted lists

---

## Algoritmos y Complejidad

### 34. ¿Qué es la Complejidad Temporal y Espacial?

**Complejidad Temporal:** Tiempo que tarda un algoritmo en función del tamaño de entrada.

**Complejidad Espacial:** Memoria que utiliza un algoritmo.

**Notaciones:**

- **O (Big O):** Límite superior (peor caso)
- **Ω (Omega):** Límite inferior (mejor caso)
- **Θ (Theta):** Límite ajustado (caso promedio)

java

```java
// O(1) - Constante
public int accederArray(int[] arr, int indice) {
    return arr[indice];
}

// O(log n) - Logarítmico
public int busquedaBinaria(int[] arr, int objetivo) {
    int izq = 0, der = arr.length - 1;
    
    while (izq <= der) {
        int medio = izq + (der - izq) / 2;
        
        if (arr[medio] == objetivo) return medio;
        if (arr[medio] < objetivo) izq = medio + 1;
        else der = medio - 1;
    }
    
    return -1;
}

// O(n) - Lineal
public int encontrarMaximo(int[] arr) {
    int max = arr[0];
    for (int num : arr) {
        if (num > max) max = num;
    }
    return max;
}

// O(n log n) - Log-lineal
public void mergeSort(int[] arr) {
    // Implementación típica de merge sort
}

// O(n²) - Cuadrático
public void bubbleSort(int[] arr) {
    for (int i = 0; i < arr.length; i++) {
        for (int j = 0; j < arr.length - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr, j, j + 1);
            }
        }
    }
}

// O(2^n) - Exponencial
public int fibonacciRecursivo(int n) {
    if (n <= 1) return n;
    return fibonacciRecursivo(n - 1) + fibonacciRecursivo(n - 2);
}
```

**Reglas para calcular complejidad:**

1. Operaciones constantes: O(1)
2. Un loop: O(n)
3. Loops anidados: Multiplicar (O(n²), O(n³), etc.)
4. Dividir problema a la mitad: O(log n)
5. Dividir y conquistar: O(n log n)

---

### 35. ¿Algoritmos de Ordenamiento - Comparación?

|Algoritmo|Mejor|Promedio|Peor|Espacio|Estable|
|---|---|---|---|---|---|
|**Bubble Sort**|O(n)|O(n²)|O(n²)|O(1)|✅|
|**Selection Sort**|O(n²)|O(n²)|O(n²)|O(1)|❌|
|**Insertion Sort**|O(n)|O(n²)|O(n²)|O(1)|✅|
|**Merge Sort**|O(n log n)|O(n log n)|O(n log n)|O(n)|✅|
|**Quick Sort**|O(n log n)|O(n log n)|O(n²)|O(log n)|❌|
|**Heap Sort**|O(n log n)|O(n log n)|O(n log n)|O(1)|❌|

**Algoritmo estable:** Mantiene el orden relativo de elementos iguales.

---

### 36. ¿Implementación de Quick Sort?

java

```java
public class QuickSort {
    public void quickSort(int[] arr, int inicio, int fin) {
        if (inicio < fin) {
            int indicePivote = particionar(arr, inicio, fin);
            
            quickSort(arr, inicio, indicePivote - 1);
            quickSort(arr, indicePivote + 1, fin);
        }
    }
    
    private int particionar(int[] arr, int inicio, int fin) {
        int pivote = arr[fin];
        int i = inicio - 1;
        
        for (int j = inicio; j < fin; j++) {
            if (arr[j] <= pivote) {
                i++;
                intercambiar(arr, i, j);
            }
        }
        
        intercambiar(arr, i + 1, fin);
        return i + 1;
    }
    
    private void intercambiar(int[] arr, int i, int j) {
        int temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }
}
```

**Características:**

- Divide y conquista
- In-place (no requiere memoria adicional significativa)
- Peor caso O(n²) cuando el pivote siempre es el menor/mayor
- Promedio O(n log n)
- Usado en `Arrays.sort()` de Java (versión optimizada)

---

### 37. ¿Implementación de Merge Sort?

java

```java
public class MergeSort {
    public void mergeSort(int[] arr, int inicio, int fin) {
        if (inicio < fin) {
            int medio = inicio + (fin - inicio) / 2;
            
            mergeSort(arr, inicio, medio);
            mergeSort(arr, medio + 1, fin);
            
            merge(arr, inicio, medio, fin);
        }
    }
    
    private void merge(int[] arr, int inicio, int medio, int fin) {
        int n1 = medio - inicio + 1;
        int n2 = fin - medio;
        
        int[] izq = new int[n1];
        int[] der = new int[n2];
        
        for (int i = 0; i < n1; i++) {
            izq[i] = arr[inicio + i];
        }
        for (int j = 0; j < n2; j++) {
            der[j] = arr[medio + 1 + j];
        }
        
        int i = 0, j = 0, k = inicio;
        
        while (i < n1 && j < n2) {
            if (izq[i] <= der[j]) {
                arr[k] = izq[i];
                i++;
            } else {
                arr[k] = der[j];
                j++;
            }
            k++;
        }
        
        while (i < n1) {
            arr[k] = izq[i];
            i++;
            k++;
        }
        
        while (j < n2) {
            arr[k] = der[j];
            j++;
            k++;
        }
    }
}
```

**Características:**

- Divide y conquista
- Siempre O(n log n) (predecible)
- Requiere O(n) espacio adicional
- Estable
- Usado en `Collections.sort()` de Java

---

### 38. ¿Búsqueda Binaria?

java

```java
public class BusquedaBinaria {
    // Iterativa
    public int busquedaBinaria(int[] arr, int objetivo) {
        int izq = 0;
        int der = arr.length - 1;
        
        while (izq <= der) {
            int medio = izq + (der - izq) / 2;
            
            if (arr[medio] == objetivo) {
                return medio;
            }
            
            if (arr[medio] < objetivo) {
                izq = medio + 1;
            } else {
                der = medio - 1;
            }
        }
        
        return -1;
    }
    
    // Recursiva
    public int busquedaBinariaRecursiva(int[] arr, int objetivo, int izq, int der) {
        if (izq > der) {
            return -1;
        }
        
        int medio = izq + (der - izq) / 2;
        
        if (arr[medio] == objetivo) {
            return medio;
        }
        
        if (arr[medio] < objetivo) {
            return busquedaBinariaRecursiva(arr, objetivo, medio + 1, der);
        }
        
        return busquedaBinariaRecursiva(arr, objetivo, izq, medio - 1);
    }
}
```

**Requisito:** El array debe estar **ordenado**.

**Complejidad:** O(log n)

**Variantes:**

- Encontrar primera/última ocurrencia
- Encontrar elemento más cercano
- Búsqueda en matriz 2D ordenada

---

### 39. ¿Programación Dinámica - ¿Qué es?

Técnica para resolver problemas dividiéndolos en **subproblemas superpuestos** y almacenando sus resultados para evitar recalcular.

**Características:**

1. **Subproblemas superpuestos:** Los mismos subproblemas se resuelven múltiples veces
2. **Subestructura óptima:** La solución óptima se construye a partir de soluciones óptimas de subproblemas

**Enfoques:**

**1. Memoization (Top-Down):**

java

```java
// Fibonacci con memoization
public class Fibonacci {
    private Map<Integer, Long> memo = new HashMap<>();
    
    public long fib(int n) {
        if (n <= 1) return n;
        
        if (memo.containsKey(n)) {
            return memo.get(n);
        }
        
        long resultado = fib(n - 1) + fib(n - 2);
        memo.put(n, resultado);
        
        return resultado;
    }
}
```

**2. Tabulation (Bottom-Up):**

java

```java
public class Fibonacci {
    public long fib(int n) {
        if (n <= 1) return n;
        
        long[] dp = new long[n + 1];
        dp[0] = 0;
        dp[1] = 1;
        
        for (int i = 2; i <= n; i++) {
            dp[i] = dp[i - 1] + dp[i - 2];
        }
        
        return dp[n];
    }
    
    // Optimizado (solo necesitamos 2 valores)
    public long fibOptimizado(int n) {
        if (n <= 1) return n;
        
        long anterior = 0, actual = 1;
        
        for (int i = 2; i <= n; i++) {
            long temp = actual;
            actual = anterior + actual;
            anterior = temp;
        }
        
        return actual;
    }
}
```

---

### 40. ¿Problema de la Mochila (Knapsack)?

java

```java
public class Knapsack {
    // 0/1 Knapsack (cada objeto se puede tomar 0 o 1 vez)
    public int knapsack(int[] pesos, int[] valores, int capacidad) {
        int n = pesos.length;
        int[][] dp = new int[n + 1][capacidad + 1];
        
        for (int i = 1; i <= n; i++) {
            for (int w = 1; w <= capacidad; w++) {
                if (pesos[i - 1] <= w) {
                    // Máximo entre: no tomar el objeto vs tomarlo
                    dp[i][w] = Math.max(
                        dp[i - 1][w], // No tomar
                        valores[i - 1] + dp[i - 1][w - pesos[i - 1]] // Tomar
                    );
                } else {
                    dp[i][w] = dp[i - 1][w];
                }
            }
        }
        
        return dp[n][capacidad];
    }
    
    // Versión optimizada (solo necesitamos la fila anterior)
    public int knapsackOptimizado(int[] pesos, int[] valores, int capacidad) {
        int n = pesos.length;
        int[] dp = new int[capacidad + 1];
        
        for (int i = 0; i < n; i++) {
            for (int w = capacidad; w >= pesos[i]; w--) {
                dp[w] = Math.max(dp[w], valores[i] + dp[w - pesos[i]]);
            }
        }
        
        return dp[capacidad];
    }
}
```

---

## Diseño de Bases de Datos

### 41. ¿Cómo diseñar una base de datos desde cero?

**Pasos:**

**1. Análisis de Requisitos:**

- Identificar entidades (sustantivos)
- Identificar relaciones (verbos)
- Identific