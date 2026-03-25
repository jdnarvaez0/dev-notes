### Java

#### 1. ¿Cuál es la diferencia entre JDK, JRE y JVM?
- **Qué busca esta pregunta:** Saber si entiendes el ecosistema de Java.

- **Respuesta simple:** La **JVM** (Java Virtual Machine) _ejecuta_ el código. El **JRE** (Java Runtime Environment) es la JVM + las librerías básicas para _correr_ aplicaciones. El **JDK** (Java Development Kit) es el JRE + las herramientas para _desarrollar_ (el compilador `javac`, etc.).

---
#### 2. ¿Qué son los tipos de datos primitivos en Java?
- **Qué busca esta pregunta:** Lo más básico de la sintaxis.
    
- **Respuesta simple:** Son los 8 tipos de datos que no son objetos: `int`, `byte`, `short`, `long`, `float`, `double`, `boolean` y `char`.

---

#### 3. Cual es la diferencia clave entre == y `.equals()`?
- Respuesta: == compara si dos variables apuntan al mismo lugar en memoria (para objetos) o si tienen el mismo valor (para primitivos). `.equals()` (que viene de la clase objeto) esta echo para comparar si los valores internos de los objetos son iguales

---

#### 4. ¿Qué es una clase y qué es un objeto?

- **Respuesta simple:** La **clase** es el molde o la plantilla (ej. la clase `Auto`). El **objeto** es la instancia creada a partir de ese molde (ej. _mi_ auto, de marca Ford, color rojo).

---

#### 5.  ¿Qué es un constructor?

- **Respuesta simple:** Es un método especial dentro de una clase que se llama automáticamente cuando creas un nuevo objeto (`new Auto()`). Se usa para inicializar los valores del objeto.

---

#### 6. ¿Cuáles son los 4 pilares de la POO? Explícamelos brevemente.

- **Respuesta simple:**
    
    - **Encapsulamiento:** Proteger los datos (atributos) de una clase usando modificadores de acceso (`private`) y exponiéndolos solo a través de métodos (`getters` y `setters`).
    - **Herencia:** Una clase (hija) puede "heredar" métodos y atributos de otra clase (padre). Sirve para reutilizar código.
    - **Polimorfismo:** La capacidad de un objeto de tomar muchas formas. (Ej. un método `hacerSonido()` que es implementado de forma diferente por la clase `Perro` y la clase `Gato`).
    - **Abstracción:** Ocultar la complejidad y mostrar solo lo esencial. (Ej. no necesitas saber _cómo_ funciona el motor para _conducir_ el auto).

---

7. **¿Cuál es la diferencia entre una clase abstracta y una interfaz?**

- **Respuesta simple:** Ambas definen un "contrato".
    
    - **Interfaz:** Es 100% abstracta (antes de Java 8). Define _qué_ se debe hacer, pero no _cómo_. Una clase puede `implements` múltiples interfaces.
        
    - **Clase Abstracta:** Puede tener métodos abstractos (sin cuerpo) y métodos concretos (con cuerpo). Una clase solo puede `extends` una clase abstracta. Se usa cuando quieres compartir código común entre subclases.

// Clase abstracta que define un "molde" para vehículos
// Clase concreta que hereda y define el comportamiento específico (extend)

---

#### 8. ¿Diferencia entre `ArrayList` y `LinkedList`? ¿Cuándo usarías cada uno?

- **Qué busca esta pregunta:** Saber si te importan las estructuras de datos y el rendimiento.
    
- **Respuesta simple:**
    
    - `ArrayList`: Usa un array por debajo. Es **muy rápido** para _leer_ elementos (acceso aleatorio por índice, `get(i)`). Es **lento** para _agregar o quitar_ elementos en medio de la lista.
        
    - `LinkedList`: Usa nodos enlazados (cada elemento apunta al siguiente). Es **rápido** para _agregar o quitar_ elementos en cualquier parte. Es **lento** para _leer_ un elemento específico (tiene que recorrer la lista).
        
- **Conclusión:** Usas `ArrayList` el 90% del tiempo. Usas `LinkedList` solo si vas a estar constantemente agregando y quitando elementos del medio de la lista.

---
#### 9. ¿Diferencia entre `List`, `Set` y `Map`?

- **Qué busca esta pregunta:** Conocer el Framework de Colecciones.
    
- **Respuesta simple:**
    - `List`: Una colección ordenada. Acepta duplicados. (Ej. `ArrayList`).
    - `Set`: Una colección que **no** acepta duplicados. (Ej. `HashSet`).
    - `Map`: Una colección de pares "clave-valor". Las claves no se pueden repetir. (Ej. `HashMap`).

---


### SpringBoot
#### 1. ¿Para qué usarías Spring?

- **La respuesta corta:** Para construir aplicaciones de backend en Java de forma rápida y robusta.
- **La explicación:** Spring es un **framework**. Imagina que quieres construir una casa. Podrías cortar tus propios árboles y hacer tus propios ladrillos (Java puro), o podrías ir a una tienda y comprar ladrillos, ventanas y puertas ya hechas (usar Spring).
- Spring te da "módulos" listos para usar para tareas comunes:
    - **Spring MVC / WebFlux:** Para crear APIs REST y páginas web.
    - **Spring Data:** Para conectarse a bases de datos (SQL como PostgreSQL, o NoSQL como MongoDB) de forma increíblemente fácil.
    - **Spring Security:** Para manejar usuarios, contraseñas, roles y proteger tus endpoints.
---

#### 2. Diferencias entre Spring y Spring Boot

- **Spring Framework:** Es la base, el conjunto de herramientas completo. Es poderoso pero requiere mucha configuración manual. Tienes que decirle exactamente qué librerías usar, cómo conectarlas, configurar el servidor web, etc. (tradicionalmente con archivos XML o clases de configuración extensas).
    
- **Spring Boot:** Es un "acelerador" para Spring. Es un proyecto que viene con **"opiniones"** sobre la mejor forma de usar Spring.
    - **Autoconfiguración:** Te configura casi todo automáticamente. Si ve que tienes la librería de "Spring Data JPA" y un conector de "MySQL", asume que quieres conectarte a una base de datos MySQL y lo configura por ti.
    - **Servidor Embebido:** Incluye un servidor (como Tomcat) dentro de la propia aplicación. No necesitas instalar un servidor por separado. Simplemente ejecutas el archivo `.jar` y funciona.
    - **Manejo de dependencias:** Simplifica las versiones de las librerías.
> **Analogía:** Si Spring Framework es una caja con todas las piezas de un auto deportivo y un manual de 500 páginas, Spring Boot es el auto ya ensamblado al que solo tienes que echarle gasolina y arrancar.

---

#### 3. ¿Qué es la Inyección de Dependencias (DI) y cómo se hace en Spring?

- **El Concepto (DI):** Es un patrón de diseño. En lugar de que un objeto cree sus propias "dependencias" (otros objetos que necesita para funcionar), estas dependencias se le "inyectan" (se le pasan) desde fuera.
    
- **El Problema que Resuelve:** Evita el "acoplamiento fuerte".
    - **Sin DI:** La `ClaseA` hace `new ClaseB()`. Ahora `ClaseA` está _casada_ con `ClaseB`. Probar `ClaseA` es difícil porque también tienes que probar `ClaseB`.
    - **Con DI:** La `ClaseA` solo dice "necesito _algo_ que funcione como `ClaseB`". Un ente externo (el "Contenedor de Spring") le pasa la instancia de `ClaseB`.
---
#### 4. ¿Qué es un Bean y cómo se puede declarar uno en Spring?

- **El Concepto:** Un **Bean** es simplemente un objeto que es creado, ensamblado y administrado por el contenedor de Spring. Es un objeto "manejado" por Spring.
- **Cómo se declara:**
    1. **Anotaciones "Stereotype" (La más común):** Le dices a Spring "esta clase es un bean". Spring la escanea, la crea y la registra.
        - `@Component`: Genérica.
        - `@Service`: Para lógica de negocio (ej. `UserService`).
        - `@Repository`: Para acceso a datos (ej. `UserRepository`).
        - `@RestController`: Para controladores de API REST (ej. `UserController`).
    2. **Anotación `@Bean` (Para configuración):** Dentro de una clase marcada con `@Configuration`, creas un método que _devuelve_ el objeto que quieres que sea un bean, y anotas ese método con `@Bean`. Esto se usa para configurar librerías externas o cosas más complejas.
---

#### 5. ¿Cómo asegurarías un endpoint con Spring Security? ¿Alternativas?

- **La respuesta Jr:** Para asegurar endpoints se usa Spring Security. Lo primero es agregar la dependencia `spring-boot-starter-security`.
---

#### 6. ¿Spring Cloud conoces?

- **Respuesta honesta (si no lo has usado):** "Lo conozco a nivel conceptual. Entiendo que es un proyecto de Spring para construir arquitecturas de **microservicios**. Ofrece herramientas para resolver problemas comunes en microservicios, como _Service Discovery_ (con Eureka, para que los servicios se encuentren entre sí), _API Gateway_ (para tener un punto de entrada único) y _Configuración Centralizada_ (Config Server). No lo he implementado en un proyecto real, pero entiendo el porqué de su existencia."