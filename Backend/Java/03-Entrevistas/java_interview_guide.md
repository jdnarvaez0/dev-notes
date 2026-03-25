# 🎯 Guía Completa para Entrevista Java

## 📋 Índice
1. [Programación Orientada a Objetos (POO)](#poo)
2. [Patrones de Diseño](#patrones)
3. [Bases de Datos y SQL](#bases-datos)
4. [Preguntas de Código y Escenarios](#codigo)

---

## <a name="poo"></a>🔷 PROGRAMACIÓN ORIENTADA A OBJETOS (POO)

### **Nivel Básico**

#### 1. ¿Qué es la POO y cuáles son sus 4 pilares?
**Respuesta:** Es un paradigma que organiza el código en objetos que combinan datos y comportamiento.

**Los 4 pilares:**
- **Encapsulamiento**: Ocultar detalles internos
- **Herencia**: Reutilizar código de clases existentes
- **Polimorfismo**: Un objeto toma múltiples formas
- **Abstracción**: Mostrar solo lo esencial

#### 2. ¿Qué es el encapsulamiento? Ejemplo
**Respuesta:** Ocultar los detalles internos usando modificadores de acceso (`private`) y exponer solo lo necesario mediante getters/setters.

```java
public class CuentaBancaria {
    private double saldo; // Privado
    
    public double getSaldo() {
        return saldo;
    }
    
    public void depositar(double monto) {
        if (monto > 0) {
            saldo += monto;
        }
    }
}
```

#### 3. Diferencia entre Clase y Objeto
- **Clase**: Plantilla o molde (ej: `class Coche`)
- **Objeto**: Instancia de la clase (ej: `Coche miCoche = new Coche()`)

#### 4. ¿Qué son los modificadores de acceso?
| Modificador | Misma Clase | Mismo Paquete | Subclase | Otros |
|------------|-------------|---------------|----------|-------|
| `private` | ✅ | ❌ | ❌ | ❌ |
| `default` | ✅ | ✅ | ❌ | ❌ |
| `protected` | ✅ | ✅ | ✅ | ❌ |
| `public` | ✅ | ✅ | ✅ | ✅ |

#### 5. ¿Qué es la herencia?
Mecanismo para crear nuevas clases basadas en existentes, heredando atributos y métodos.

```java
public class Empleado {
    protected String nombre;
    
    public void trabajar() {
        System.out.println(nombre + " está trabajando");
    }
}

public class Desarrollador extends Empleado {
    private String lenguaje;
    
    @Override
    public void trabajar() {
        System.out.println(nombre + " programa en " + lenguaje);
    }
}
```

### **Nivel Intermedio**

#### 6. ¿Qué es el polimorfismo? Tipos
**Respuesta:** Capacidad de un objeto de tomar muchas formas.

**Tipos:**
- **Sobrecarga (Overloading)**: Mismo nombre, diferentes parámetros
- **Sobrescritura (Overriding)**: Redefinir método de la clase padre

```java
// Sobrecarga
public int sumar(int a, int b) { return a + b; }
public double sumar(double a, double b) { return a + b; }

// Sobrescritura
Animal miAnimal = new Perro();
miAnimal.hacerSonido(); // "Guau" (polimorfismo en tiempo de ejecución)
```

#### 7. Diferencia entre Clase Abstracta e Interfaz
| Clase Abstracta | Interfaz |
|----------------|----------|
| Puede tener métodos concretos | Solo abstractos (< Java 8) |
| Tiene constructores | NO tiene constructores |
| Herencia simple | Implementación múltiple |
| "ES UN" | "PUEDE HACER" |

```java
abstract class Vehiculo { // ES UN vehículo
    protected String marca;
    public abstract void acelerar();
}

interface Volador { // PUEDE volar
    void despegar();
}

class Avion extends Vehiculo implements Volador {
    // Implementación
}
```

#### 8. ¿Composición vs Herencia?
- **Herencia**: "ES UN" (ej: Perro ES UN Animal)
- **Composición**: "TIENE UN" (ej: Coche TIENE UN Motor) - **Preferible**

```java
public class Coche {
    private Motor motor; // Composición
    
    public void encender() {
        motor.arrancar();
    }
}
```

**Ventaja de Composición:**
- Mayor flexibilidad
- Menos acoplamiento
- Evita jerarquías profundas

#### 9. ¿Qué son los Generics?
Permiten escribir código reutilizable con type-safety.

```java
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
```

#### 10. ¿Qué es el acoplamiento y la cohesión?
- **Acoplamiento**: Dependencia entre clases (queremos BAJO)
- **Cohesión**: Relación entre elementos de una clase (queremos ALTA)

**Objetivo: Bajo acoplamiento + Alta cohesión**

---

## <a name="patrones"></a>🎨 PATRONES DE DISEÑO

### **Patrones Creacionales**

#### 11. ¿Qué es el patrón Singleton?
**Propósito:** Garantizar que una clase tenga solo UNA instancia.

```java
public class Database {
    private static Database instance;
    
    private Database() {} // Constructor privado
    
    public static Database getInstance() {
        if (instance == null) {
            instance = new Database();
        }
        return instance;
    }
}
```

**Uso:** Conexiones BD, configuraciones, loggers.

#### 12. ¿Qué es el patrón Factory?
**Propósito:** Crear objetos sin especificar la clase exacta.

```java
public class VehiculoFactory {
    public Vehiculo crearVehiculo(String tipo) {
        if (tipo.equals("coche")) return new Coche();
        if (tipo.equals("moto")) return new Moto();
        return null;
    }
}
```

#### 13. ¿Qué es el patrón Builder?
**Propósito:** Construir objetos complejos paso a paso.

```java
public class Usuario {
    private String nombre;
    private String email;
    private int edad;
    
    public static class Builder {
        private Usuario usuario = new Usuario();
        
        public Builder nombre(String nombre) {
            usuario.nombre = nombre;
            return this;
        }
        
        public Builder email(String email) {
            usuario.email = email;
            return this;
        }
        
        public Usuario build() {
            return usuario;
        }
    }
}

// Uso
Usuario user = new Usuario.Builder()
    .nombre("Juan")
    .email("juan@email.com")
    .build();
```

### **Patrones Estructurales**

#### 14. ¿Qué es el patrón Adapter?
**Propósito:** Permitir que clases incompatibles trabajen juntas.

```java
// Sistema antiguo
class PrinterOld {
    public void printOld(String text) {
        System.out.println("Old: " + text);
    }
}

// Adapter
class PrinterAdapter implements NewPrinter {
    private PrinterOld oldPrinter;
    
    public void print(String text) {
        oldPrinter.printOld(text);
    }
}
```

#### 15. ¿Qué es el patrón Decorator?
**Propósito:** Añadir funcionalidad a objetos dinámicamente.

```java
interface Cafe {
    double getCosto();
}

class CafeSimple implements Cafe {
    public double getCosto() { return 2.0; }
}

class ConLeche implements Cafe {
    private Cafe cafe;
    
    public ConLeche(Cafe cafe) {
        this.cafe = cafe;
    }
    
    public double getCosto() {
        return cafe.getCosto() + 0.5;
    }
}

// Uso
Cafe miCafe = new ConLeche(new CafeSimple()); // 2.5
```

### **Patrones Comportamentales**

#### 16. ¿Qué es el patrón Strategy?
**Propósito:** Definir familia de algoritmos intercambiables.

```java
interface EstrategiaPago {
    void pagar(int monto);
}

class PagoTarjeta implements EstrategiaPago {
    public void pagar(int monto) {
        System.out.println("Pagando " + monto + " con tarjeta");
    }
}

class PagoPaypal implements EstrategiaPago {
    public void pagar(int monto) {
        System.out.println("Pagando " + monto + " con PayPal");
    }
}

class CarritoCompras {
    private EstrategiaPago estrategia;
    
    public void setEstrategia(EstrategiaPago estrategia) {
        this.estrategia = estrategia;
    }
    
    public void checkout(int monto) {
        estrategia.pagar(monto);
    }
}
```

#### 17. ¿Qué es el patrón Observer?
**Propósito:** Notificar automáticamente a objetos cuando cambia el estado.

```java
interface Observer {
    void actualizar(String mensaje);
}

class Suscriptor implements Observer {
    private String nombre;
    
    public void actualizar(String mensaje) {
        System.out.println(nombre + " recibió: " + mensaje);
    }
}

class Canal {
    private List<Observer> suscriptores = new ArrayList<>();
    
    public void suscribir(Observer obs) {
        suscriptores.add(obs);
    }
    
    public void notificar(String mensaje) {
        for (Observer obs : suscriptores) {
            obs.actualizar(mensaje);
        }
    }
}
```

#### 18. ¿Qué es Dependency Injection?
**Propósito:** Inyectar dependencias en lugar de crearlas internamente.

```java
// ❌ Sin DI (alto acoplamiento)
class ProcesadorPedidos {
    private MySQLDatabase db = new MySQLDatabase();
}

// ✅ Con DI (bajo acoplamiento)
class ProcesadorPedidos {
    private Database db;
    
    public ProcesadorPedidos(Database db) {
        this.db = db; // Inyección por constructor
    }
}
```

---

## <a name="bases-datos"></a>🗄️ BASES DE DATOS Y SQL

### **Conceptos Fundamentales**

#### 19. ¿Qué es una Base de Datos Relacional?
Sistema que organiza datos en **tablas** relacionadas mediante **claves**.

**Características:**
- Esquema fijo
- Lenguaje SQL
- Transacciones ACID
- Ejemplos: MySQL, PostgreSQL, Oracle

#### 20. ¿Qué es una Primary Key?
Columna que identifica **únicamente** cada fila.

**Características:**
- Única (no duplicados)
- No puede ser NULL
- Inmutable
- Solo UNA por tabla

```sql
CREATE TABLE usuarios (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL
);
```

#### 21. ¿Qué es una Foreign Key?
Columna que establece una **relación** con la Primary Key de otra tabla.

```sql
CREATE TABLE pedidos (
    id INT PRIMARY KEY,
    cliente_id INT,
    FOREIGN KEY (cliente_id) REFERENCES clientes(id)
        ON DELETE CASCADE
);
```

**Acciones:**
- `CASCADE`: Propaga cambios/eliminación
- `SET NULL`: Establece NULL
- `RESTRICT`: Impide operación

#### 22. Tipos de relaciones entre tablas
**1. Uno a Uno (1:1):** Persona - Pasaporte
```sql
CREATE TABLE pasaportes (
    persona_id INT UNIQUE, -- UNIQUE garantiza 1:1
    FOREIGN KEY (persona_id) REFERENCES personas(id)
);
```

**2. Uno a Muchos (1:N):** Cliente - Pedidos
```sql
-- Un cliente puede tener muchos pedidos
```

**3. Muchos a Muchos (N:M):** Estudiantes - Cursos
```sql
-- Necesita tabla intermedia
CREATE TABLE inscripciones (
    estudiante_id INT,
    curso_id INT,
    PRIMARY KEY (estudiante_id, curso_id),
    FOREIGN KEY (estudiante_id) REFERENCES estudiantes(id),
    FOREIGN KEY (curso_id) REFERENCES cursos(id)
);
```

### **Normalización**

#### 23. ¿Qué es la normalización?
Proceso para **reducir redundancia** y **mejorar integridad**.

**Formas Normales:**

**1NF:** Valores atómicos (no divisibles)
```sql
-- ❌ NO está en 1NF
productos VARCHAR(500) -- "Prod1, Prod2"

-- ✅ SÍ está en 1NF
CREATE TABLE detalle_pedido (
    producto VARCHAR(100)
);
```

**2NF:** No hay dependencias parciales
- Todos los atributos dependen de TODA la clave primaria

**3NF:** No hay dependencias transitivas
- Atributos no clave no dependen de otros no clave

```sql
-- ❌ NO está en 3NF
CREATE TABLE empleados (
    id INT PRIMARY KEY,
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
    departamento_id INT,
    FOREIGN KEY (departamento_id) REFERENCES departamentos(id)
);
```

#### 24. ¿Cuándo NO normalizar (desnormalización)?
Para **mejorar rendimiento** en:
- Consultas frecuentes con muchos JOINs
- Reportes y análisis
- Data Warehouses

### **SQL Avanzado**

#### 25. Diferencia entre WHERE y HAVING
| WHERE | HAVING |
|-------|--------|
| Filtra **filas** antes de agrupar | Filtra **grupos** después de agrupar |
| NO usa funciones agregadas | SÍ usa funciones agregadas |
| Antes de GROUP BY | Después de GROUP BY |

```sql
-- WHERE: Filtra filas
SELECT departamento, AVG(salario)
FROM empleados
WHERE salario > 30000
GROUP BY departamento;

-- HAVING: Filtra grupos
SELECT departamento, AVG(salario)
FROM empleados
GROUP BY departamento
HAVING AVG(salario) > 50000;
```

#### 26. ¿Qué son los JOINs?
**INNER JOIN:** Solo coincidencias
```sql
SELECT * FROM clientes c
INNER JOIN pedidos p ON c.id = p.cliente_id;
```

**LEFT JOIN:** Todos de la izquierda + coincidencias
```sql
SELECT * FROM clientes c
LEFT JOIN pedidos p ON c.id = p.cliente_id;
```

**RIGHT JOIN:** Todos de la derecha + coincidencias

**FULL OUTER JOIN:** Todos de ambas tablas

#### 27. ¿Qué son las subconsultas?
Consulta dentro de otra consulta.

```sql
-- Escalar (devuelve un valor)
SELECT nombre FROM empleados
WHERE salario > (SELECT AVG(salario) FROM empleados);

-- Tabla (devuelve múltiples filas)
SELECT nombre FROM empleados
WHERE departamento_id IN (
    SELECT id FROM departamentos WHERE ubicacion = 'Madrid'
);

-- Correlacionada (referencia tabla externa)
SELECT e1.nombre, e1.salario
FROM empleados e1
WHERE e1.salario > (
    SELECT AVG(e2.salario)
    FROM empleados e2
    WHERE e2.departamento_id = e1.departamento_id
);
```

#### 28. ¿Qué son los índices?
Estructuras que **aceleran búsquedas** a cambio de espacio y tiempo de escritura.

```sql
-- Crear índice
CREATE INDEX idx_nombre ON usuarios(nombre);

-- Índice compuesto
CREATE INDEX idx_nombre_apellido ON usuarios(nombre, apellido);

-- Índice único
CREATE UNIQUE INDEX idx_email ON usuarios(email);
```

**Cuándo usar:**
- ✅ Columnas en WHERE, ORDER BY, JOIN
- ❌ Tablas pequeñas
- ❌ Columnas con muchos valores NULL
- ❌ Columnas actualizadas frecuentemente

### **Transacciones**

#### 29. ¿Qué es una transacción y ACID?
**Transacción:** Secuencia de operaciones como unidad indivisible.

```sql
START TRANSACTION;
UPDATE cuentas SET saldo = saldo - 100 WHERE id = 1;
UPDATE cuentas SET saldo = saldo + 100 WHERE id = 2;
COMMIT; -- o ROLLBACK si falla
```

**Propiedades ACID:**
- **Atomicidad**: Todo o nada
- **Consistencia**: Estado válido a estado válido
- **Isolation**: Transacciones no interfieren
- **Durabilidad**: Cambios persisten

#### 30. Niveles de aislamiento
| Nivel | Dirty Read | Non-Repeatable Read | Phantom Read |
|-------|------------|---------------------|--------------|
| READ UNCOMMITTED | Permite | Permite | Permite |
| READ COMMITTED | Previene | Permite | Permite |
| REPEATABLE READ | Previene | Previene | Permite |
| SERIALIZABLE | Previene | Previene | Previene |

### **NoSQL**

#### 31. ¿SQL vs NoSQL - Cuándo usar?
| SQL | NoSQL |
|-----|-------|
| Datos estructurados | Datos semi/no estructurados |
| Esquema fijo | Esquema flexible |
| ACID garantizado | Eventualmente consistente |
| Escalabilidad vertical | Escalabilidad horizontal |

**Usa SQL:** Transacciones ACID, relaciones complejas, estructura definida

**Usa NoSQL:** Big Data, escalabilidad horizontal, esquema cambiante

---

## <a name="codigo"></a>💻 PREGUNTAS DE CÓDIGO Y ESCENARIOS

### **Estructuras de Datos**

#### 32. Implementa una Lista Enlazada
```java
class Nodo {
    int valor;
    Nodo siguiente;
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
}
```

#### 33. ¿Qué es un HashMap y cómo funciona?
Estructura que mapea claves a valores usando función hash.

**Complejidad:** O(1) promedio para get/put/remove

```java
HashMap<String, Integer> mapa = new HashMap<>();
mapa.put("Juan", 25);
mapa.get("Juan"); // 25
```

**Manejo de colisiones:**
- Chaining (listas enlazadas)
- Open Addressing

### **Algoritmos**

#### 34. Implementa Búsqueda Binaria
```java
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
```

**Complejidad:** O(log n)
**Requisito:** Array ordenado

#### 35. Complejidad Temporal - Ejemplos
```java
// O(1) - Constante
arr[0]

// O(log n) - Logarítmico
busquedaBinaria()

// O(n) - Lineal
for (int i = 0; i < n; i++)

// O(n log n) - Log-lineal
mergeSort()

// O(n²) - Cuadrático
for (int i = 0; i < n; i++)
    for (int j = 0; j < n; j++)
```

### **Preguntas de Escenario**

#### 36. ¿Cómo diseñarías un sistema de caché?
```java
class Cache<K, V> {
    private Map<K, V> cache = new LinkedHashMap<>();
    private int maxSize;
    
    public V get(K key) {
        return cache.get(key);
    }
    
    public void put(K key, V value) {
        if (cache.size() >= maxSize) {
            K oldestKey = cache.keySet().iterator().next();
            cache.remove(oldestKey);
        }
        cache.put(key, value);
    }
}
```

#### 37. ¿Cómo optimizarías una query SQL lenta?
1. Agregar índices en columnas de WHERE/JOIN
2. Evitar SELECT *
3. Usar EXPLAIN para ver plan de ejecución
4. Limitar resultados con LIMIT
5. Considerar desnormalización si hay muchos JOINs

#### 38. Diferencia entre == y equals()
```java
String s1 = "Hola";
String s2 = "Hola";
String s3 = new String("Hola");

s1 == s2;        // true (mismo objeto en pool)
s1 == s3;        // false (diferente referencia)
s1.equals(s3);   // true (mismo contenido)
```

**==** compara referencias
**equals()** compara contenido

---

## 🎯 CONSEJOS FINALES

### Preguntas que SIEMPRE debes saber responder:
1. Los 4 pilares de POO con ejemplos
2. Diferencia entre Clase Abstracta e Interfaz
3. Qué son Primary Key y Foreign Key
4. Diferencia entre WHERE y HAVING
5. Qué es una transacción ACID
6. Al menos 3 patrones de diseño (Singleton, Factory, Strategy)
7. Complejidad temporal de operaciones comunes
8. Diferencia entre == y equals()

### Durante la entrevista:
- ✅ Piensa en voz alta
- ✅ Pregunta si no entiendes algo
- ✅ Da ejemplos concretos
- ✅ Menciona trade-offs (ventajas/desventajas)
- ❌ No digas "no sé" sin intentar razonar
- ❌ No memorices código, entiende conceptos

**¡Mucha suerte en tu entrevista! 🚀**