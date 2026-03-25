## Java + Spring Boot + React + Redux + Docker + CI/CD

---

## 📚 ÍNDICE EXPANDIDO
1. [[#Java Fundamentos]]
2. [[#Java POO]]
3. [[#Java Colecciones]]
4. [[#Patrones de Diseño SOLID]]
5. [[#Estructuras de Datos]]
6. [[#Spring Boot]]
7. [[#APIs REST y SOAP]]
8. [[#Bases de Datos & JPA]]
9. [[#React Fundamentos]]
10. [[#React Hooks]]
11. [[#Redux y Redux Saga]]
12. [[#Integración Frontend-Backend]]
13. [[#Docker]]
14. [[#CI/CD]]
15. [[#Seguridad]]
16. [[#Testing]]
17. [[#Preguntas Generales]]

---

## Patrones de Diseño SOLID

### 54. ¿Qué son los principios SOLID?
Son 5 principios de diseño de POO que buscan crear software más entendible, flexible y mantenible.

- **S** (Single Responsibility): Cada clase debe tener **una sola responsabilidad**.
- **O** (Open/Closed): El código debe estar **abierto a extensión**, pero **cerrado a modificación**. (Usa herencia o interfaces, no modifiques código que ya funciona).
- **L** (Liskov Substitution): Las clases hijas deben poder ser usadas en lugar de sus clases padre sin romper el programa.
- **I** (Interface Segregation): Es mejor tener muchas **interfaces pequeñas y específicas** que una sola interfaz gigante.
- **D** (Dependency Inversion): Depende de **abstracciones** (interfaces), no de **implementaciones** (clases concretas). Es la base de la Inyección de Dependencias.

#### S - Single Responsibility Principle (SRP)
Una clase debe tener **una sola razón para cambiar**.

```java
// ❌ MAL - Clase con múltiples responsabilidades
public class User {
    public void save() { } // Persistencia
    public void sendEmail() { } // Notificación
    public void generateReport() { } // Reportes
}

// ✅ BIEN - Separar responsabilidades
public class User { }
public class UserRepository { public void save(User u) { } }
public class EmailService { public void sendEmail(User u) { } }
public class ReportGenerator { public void generate(User u) { } }
```

#### O - Open/Closed Principle
Abierto para **extensión**, cerrado para **modificación**.

```java
// ✅ Usar interfaces para extender sin modificar
public interface PaymentMethod {
    void pay(double amount);
}

public class CreditCard implements PaymentMethod { }
public class PayPal implements PaymentMethod { }
// Agregar nuevos métodos sin modificar código existente
```

#### L - Liskov Substitution Principle
Los objetos hijos deben poder **sustituir** a sus padres sin romper el programa.

```java
// ❌ MAL - Violar LSP
public class Bird {
    public void fly() { }
}
public class Penguin extends Bird {
    public void fly() { 
        throw new UnsupportedOperationException(); // ❌
    }
}

// ✅ BIEN
public interface Flyable {
    void fly();
}
public class Sparrow implements Flyable { }
// Penguin NO implementa Flyable
```

#### I - Interface Segregation Principle
Muchas interfaces específicas son mejores que una general.

```java
// ❌ MAL - Interfaz muy grande
public interface Worker {
    void work();
    void eat();
    void sleep();
}

// ✅ BIEN - Interfaces segregadas
public interface Workable { void work(); }
public interface Eatable { void eat(); }
public interface Sleepable { void sleep(); }
```

#### D - Dependency Inversion Principle
Depender de **abstracciones**, no de implementaciones concretas.

```java
// ❌ MAL
public class UserService {
    private MySQLDatabase db = new MySQLDatabase(); // Dependencia concreta
}

// ✅ BIEN
public class UserService {
    private Database db; // Abstracción
    
    public UserService(Database db) {
        this.db = db;
    }
}
```

---

### 55. ¿Qué es el patrón Singleton?
Asegura que una clase tenga **una única instancia** global.

```java
public class DatabaseConnection {
    private static DatabaseConnection instance;
    
    private DatabaseConnection() { } // Constructor privado
    
    public static DatabaseConnection getInstance() {
        if (instance == null) {
            instance = new DatabaseConnection();
        }
        return instance;
    }
}
```

**En Spring:** Todos los beans son singleton por defecto.

---

### 56. ¿Qué es el patrón Factory?
Crea objetos sin exponer la lógica de creación.

```java
public interface Animal {
    void makeSound();
}

public class AnimalFactory {
    public static Animal createAnimal(String type) {
        switch (type) {
            case "dog": return new Dog();
            case "cat": return new Cat();
            default: throw new IllegalArgumentException();
        }
    }
}
```

---

### 57. ¿Qué es el patrón Builder?
Construye objetos complejos paso a paso.

```java
public class User {
    private String name;
    private int age;
    private String email;
    
    public static class Builder {
        private String name;
        private int age;
        private String email;
        
        public Builder name(String name) {
            this.name = name;
            return this;
        }
        
        public Builder age(int age) {
            this.age = age;
            return this;
        }
        
        public User build() {
            return new User(this);
        }
    }
}

// Uso
User user = new User.Builder()
    .name("Juan")
    .age(25)
    .build();
```

**En Spring:** Lombok tiene `@Builder`.

---

### 58. ¿Qué es el patrón Strategy?
Define una familia de algoritmos intercambiables.

```java
public interface SortStrategy {
    void sort(int[] array);
}

public class QuickSort implements SortStrategy { }
public class BubbleSort implements SortStrategy { }

public class Sorter {
    private SortStrategy strategy;
    
    public void setStrategy(SortStrategy strategy) {
        this.strategy = strategy;
    }
    
    public void executeSort(int[] array) {
        strategy.sort(array);
    }
}
```

---

### 59. ¿Qué es el patrón Observer?
Un objeto notifica automáticamente a sus "observadores" cuando cambia su estado.

```java
public interface Observer {
    void update(String message);
}

public class Subject {
    private List<Observer> observers = new ArrayList<>();
    
    public void attach(Observer obs) {
        observers.add(obs);
    }
    
    public void notifyObservers(String msg) {
        for (Observer obs : observers) {
            obs.update(msg);
        }
    }
}
```

**En React:** Este patrón está en la base de `useState` y eventos.

Resumen:
- **Singleton:** Asegura que una clase tenga **una sola instancia** y provee un punto de acceso global a ella. (Los Beans de Spring son Singleton por defecto).
- **Factory:** Define una interfaz para crear un objeto, pero deja que las subclases decidan qué clase instanciar.
- **Builder:** Permite construir objetos complejos paso a paso. Es útil cuando un objeto tiene muchos parámetros opcionales. (Ej. `StringBuilder`).
- **Observer:** Define una dependencia uno-a-muchos. Cuando un objeto cambia su estado, todos sus dependientes son notificados. (Usado en sistemas de eventos).

---

## Estructuras de Datos

### 60. Complejidad temporal (Big O) - ¿Qué es?
Medida de cómo crece el tiempo de ejecución según el tamaño de entrada.

| Notación | Nombre | Ejemplo |
|----------|--------|---------|
| O(1) | Constante | Acceder a un array por índice |
| O(log n) | Logarítmico | Búsqueda binaria |
| O(n) | Lineal | Recorrer un array |
| O(n log n) | Log-lineal | Merge sort, Quick sort |
| O(n²) | Cuadrático | Dos loops anidados |
| O(2^n) | Exponencial | Fibonacci recursivo |

---

### 61. ¿Diferencia entre Array y ArrayList?
- **Array:** Tamaño fijo, puede almacenar primitivos
- **ArrayList:** Tamaño dinámico, solo objetos (usa autoboxing para primitivos)

```java
int[] array = new int[5]; // Fijo
ArrayList<Integer> list = new ArrayList<>(); // Dinámico
```

---

### 62. ¿Qué es una LinkedList y cuándo usarla?
Lista donde cada nodo apunta al siguiente.

**Ventajas:**
- Inserción/eliminación rápida en cualquier posición: O(1)

**Desventajas:**
- Acceso lento por índice: O(n)

**Úsala cuando:** Insertarás/eliminarás frecuentemente en medio de la lista.

---

### 63. ¿Qué es una Queue y sus implementaciones?
Estructura FIFO (First In, First Out).

**Implementaciones:**
- `LinkedList`: Queue general
- `PriorityQueue`: Ordena por prioridad
- `ArrayDeque`: Más eficiente que LinkedList

```java
Queue<String> queue = new LinkedList<>();
queue.offer("A"); // Agregar
queue.poll(); // Remover y devolver
queue.peek(); // Ver sin remover
```

---

### 64. ¿Qué es una Stack?
Estructura LIFO (Last In, First Out).

```java
Stack<Integer> stack = new Stack<>();
stack.push(1); // Agregar
stack.pop(); // Remover último
stack.peek(); // Ver último sin remover
```

**Uso común:** Deshacer (undo), navegación hacia atrás, validar paréntesis.

---

### 65. ¿Cómo funciona un HashMap internamente?
Usa un **array de buckets** y **hash functions**.

1. Calcula hash de la clave
2. Hash mod tamaño array = índice del bucket
3. Si hay colisión, usa linked list (o árbol desde Java 8)

**Complejidad:**
- Get/Put: O(1) promedio
- Peor caso (muchas colisiones): O(n)

---

### 66. ¿Qué es una HashTable vs HashMap?
| HashMap | HashTable |
|---------|-----------|
| No sincronizado (más rápido) | Sincronizado (thread-safe) |
| Permite null keys/values | NO permite null |
| Java moderno | Legacy (Java 1.0) |

**Regla:** Usa `HashMap` o `ConcurrentHashMap` si necesitas thread-safety.

---

### 67. ¿Qué es un TreeSet?
Set ordenado usando un árbol rojo-negro.

```java
TreeSet<Integer> set = new TreeSet<>();
set.add(5);
set.add(2);
set.add(8);
// Orden: [2, 5, 8]
```

**Complejidad:** O(log n) para add/remove/contains.

---

## APIs REST y SOAP

### 68. ¿Diferencia entre REST y SOAP?

| REST | SOAP |
|------|------|
| Arquitectura | Protocolo |
| Usa HTTP | Puede usar HTTP, SMTP, etc. |
| Formato: JSON, XML | Solo XML |
| Más ligero y rápido | Más pesado |
| Sin estado | Puede tener estado |
| No tiene contrato estricto | WSDL (contrato obligatorio) |

**Cuándo usar SOAP:** Sistemas legacy, transacciones bancarias (requiere ACID), seguridad extrema.

---

### 69. ¿Qué es HATEOAS?
**Hypermedia As The Engine Of Application State**. Nivel avanzado de REST donde las respuestas incluyen links a acciones disponibles.

```json
{
  "id": 1,
  "nombre": "Juan",
  "_links": {
    "self": "/users/1",
    "orders": "/users/1/orders",
    "delete": "/users/1"
  }
}
```

---

### 70. ¿Qué es el versionado de APIs?
Técnica para mantener compatibilidad mientras evoluciona tu API.

**Métodos:**
```java
// 1. URL
@GetMapping("/api/v1/users")
@GetMapping("/api/v2/users")

// 2. Query parameter
@GetMapping("/api/users?version=1")

// 3. Header
@GetMapping(value = "/api/users", headers = "API-Version=1")
```

---

### 71. ¿Qué es idempotencia?
Propiedad donde repetir la misma operación produce el mismo resultado.

**Ejemplos:**
- `GET /users/1` → Idempotente (leer 1 o 100 veces da lo mismo)
- `PUT /users/1` → Idempotente (actualizar 1 o 100 veces da lo mismo)
- `POST /users` → NO idempotente (crea múltiples usuarios)
- `DELETE /users/1` → Idempotente (eliminar un usuario ya eliminado no cambia nada)

---

### 72. ¿Qué es Richardson Maturity Model?
Niveles de madurez de una API REST:

- **Nivel 0:** Un endpoint, todo por POST (no es REST)
- **Nivel 1:** Múltiples URIs, recursos separados
- **Nivel 2:** Usa métodos HTTP correctamente + códigos de estado
- **Nivel 3:** HATEOAS (hypermedia)

La mayoría de APIs están en Nivel 2.

---

## Redux y Redux Saga

### 73. ¿Qué es Redux?
Librería para manejar **estado global** de forma predecible en JavaScript.

**Principios:**
1. **Single source of truth:** Un solo store para toda la app
2. **State is read-only:** Solo se modifica con acciones
3. **Changes via pure functions:** Los reducers son funciones puras

---

### 74. Conceptos clave de Redux

**Store:** Objeto que contiene el estado global
```javascript
import { createStore } from 'redux';
const store = createStore(rootReducer);
```

**Action:** Objeto que describe QUÉ pasó
```javascript
const action = {
  type: 'ADD_TODO',
  payload: { id: 1, text: 'Aprender Redux' }
};
```

**Reducer:** Función pura que describe CÓMO cambia el estado
```javascript
function todosReducer(state = [], action) {
  switch (action.type) {
    case 'ADD_TODO':
      return [...state, action.payload];
    case 'REMOVE_TODO':
      return state.filter(todo => todo.id !== action.payload);
    default:
      return state;
  }
}
```

**Dispatch:** Función para enviar acciones
```javascript
store.dispatch({ type: 'ADD_TODO', payload: todo });
```

---

### 75. ¿Qué es Redux Saga?
Middleware para manejar **efectos secundarios** (llamadas API, async) en Redux.

**Ventajas sobre Redux Thunk:**
- Más testeable
- Mejor para lógica compleja
- Usa generators (function*)

```javascript
import { call, put, takeEvery } from 'redux-saga/effects';

// Worker Saga
function* fetchUserSaga(action) {
  try {
    const user = yield call(api.fetchUser, action.payload);
    yield put({ type: 'FETCH_USER_SUCCESS', payload: user });
  } catch (error) {
    yield put({ type: 'FETCH_USER_FAILURE', error });
  }
}

// Watcher Saga
function* watchFetchUser() {
  yield takeEvery('FETCH_USER_REQUEST', fetchUserSaga);
}
```

---

### 76. ¿Efectos principales en Redux Saga?

| Efecto | Propósito |
|--------|-----------|
| `call` | Llamar función (API, etc.) |
| `put` | Despachar acción |
| `take` | Esperar acción específica |
| `takeEvery` | Escuchar TODAS las acciones de un tipo |
| `takeLatest` | Solo la ÚLTIMA acción (cancela anteriores) |
| `fork` | Ejecutar tarea en paralelo |
| `select` | Obtener datos del store |

---

### 77. ¿Redux Toolkit vs Redux tradicional?
**Redux Toolkit** es la forma moderna y recomendada:

```javascript
// Redux tradicional (verbose)
const ADD_TODO = 'ADD_TODO';
function addTodo(todo) { return { type: ADD_TODO, payload: todo }; }
function todosReducer(state = [], action) { /* ... */ }

// Redux Toolkit (conciso)
import { createSlice } from '@reduxjs/toolkit';

const todosSlice = createSlice({
  name: 'todos',
  initialState: [],
  reducers: {
    addTodo: (state, action) => {
      state.push(action.payload); // ¡Mutación directa gracias a Immer!
    }
  }
});
```

**Ventajas:**
- Menos boilerplate
- Immer incluido (puedes "mutar" el estado)
- createAsyncThunk para async (alternativa a Saga)

---

### 78. ¿Cuándo usar Redux?
**USA Redux si:**
- Estado compartido entre muchos componentes
- Estado que cambia frecuentemente
- Lógica compleja de actualización
- App mediana/grande

**NO uses Redux si:**
- App pequeña
- Estado solo en algunos componentes (usa Context API o props)
- Proyecto simple

**Alternativas:** Context API, Zustand, Jotai, Recoil.

---

## Docker

### 79. ¿Qué es Docker?
Plataforma para crear, distribuir y ejecutar aplicaciones en **contenedores**.

**Contenedor:** Paquete ligero que incluye:
- Tu aplicación
- Dependencias
- Runtime
- Configuración

---

### 80. Diferencia entre Imagen y Contenedor

| Imagen | Contenedor |
|--------|-----------|
| Plantilla inmutable | Instancia en ejecución |
| Se construye con Dockerfile | Se crea desde una imagen |
| Es un archivo | Es un proceso |

**Analogía:** Imagen = Clase, Contenedor = Objeto

---

### 81. ¿Qué es un Dockerfile?
Archivo con instrucciones para construir una imagen.

```dockerfile
# Imagen base
FROM openjdk:17-alpine

# Directorio de trabajo
WORKDIR /app

# Copiar JAR
COPY target/myapp.jar app.jar

# Puerto
EXPOSE 8080

# Comando de inicio
ENTRYPOINT ["java", "-jar", "app.jar"]
```

**Construir imagen:**
```bash
docker build -t myapp:1.0 .
```

---

### 82. ¿Comandos Docker esenciales?

```bash
# Ver imágenes
docker images

# Descargar imagen
docker pull nginx

# Ejecutar contenedor
docker run -d -p 8080:80 --name mynginx nginx
# -d: detached (background)
# -p: mapear puertos host:contenedor
# --name: nombre del contenedor

# Ver contenedores corriendo
docker ps

# Ver todos los contenedores
docker ps -a

# Detener contenedor
docker stop mynginx

# Eliminar contenedor
docker rm mynginx

# Ver logs
docker logs mynginx

# Entrar al contenedor
docker exec -it mynginx /bin/bash
```

---

### 83. ¿Qué es Docker Compose?
Herramienta para definir y ejecutar aplicaciones **multi-contenedor**.

**docker-compose.yml:**
```yaml
version: '3.8'
services:
  backend:
    build: ./backend
    ports:
      - "8080:8080"
    environment:
      - DB_HOST=database
    depends_on:
      - database
  
  database:
    image: postgres:15
    environment:
      - POSTGRES_PASSWORD=secret
    volumes:
      - db-data:/var/lib/postgresql/data
  
  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    depends_on:
      - backend

volumes:
  db-data:
```

**Comandos:**
```bash
docker-compose up -d      # Iniciar todos los servicios
docker-compose down       # Detener y eliminar
docker-compose logs -f    # Ver logs en tiempo real
docker-compose ps         # Ver servicios corriendo
```

---

### 84. ¿Qué son los volúmenes en Docker?
Mecanismo para **persistir datos** fuera del contenedor.

**Tipos:**
1. **Named volumes:** Manejados por Docker
2. **Bind mounts:** Mapea directorio del host
3. **tmpfs:** Almacenamiento temporal en memoria

```bash
# Named volume
docker run -v mydata:/app/data myapp

# Bind mount
docker run -v /home/user/code:/app myapp
```

---

### 85. ¿Buenas prácticas con Docker?
- Usa imágenes base **oficiales** y **pequeñas** (alpine)
- Una sola responsabilidad por contenedor
- Usa `.dockerignore` (como .gitignore)
- Multi-stage builds para imágenes más pequeñas
- No guardes secretos en la imagen
- Usa variables de entorno para configuración

**Multi-stage build:**
```dockerfile
# Stage 1: Build
FROM maven:3.8-openjdk-17 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn clean package

# Stage 2: Runtime
FROM openjdk:17-alpine
COPY --from=build /app/target/myapp.jar app.jar
ENTRYPOINT ["java", "-jar", "app.jar"]
```

---

## CI/CD

### 86. ¿Qué es CI/CD?
Automatización del ciclo de desarrollo de software.

**CI (Continuous Integration):**
- Integrar código frecuentemente (varias veces al día)
- Ejecutar tests automáticamente
- Detectar errores temprano

**CD (Continuous Delivery):**
- Despliegue automático a staging
- Listo para producción con un click

**CD (Continuous Deployment):**
- Despliegue automático a producción
- Sin intervención manual

---

### 87. ¿Pipeline de CI/CD típico?

```
1. Push código → Git
2. Webhook → CI server detecta cambio
3. Build → Compilar código
4. Test → Ejecutar tests unitarios/integración
5. Análisis estático → SonarQube, ESLint
6. Build imagen Docker
7. Push imagen → Docker Registry
8. Deploy → Staging
9. Tests E2E
10. Deploy → Producción (manual o automático)
```

---

### 88. ¿GitHub Actions ejemplo?

**.github/workflows/ci.yml:**
```yaml
name: CI/CD Pipeline

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Set up JDK 17
      uses: actions/setup-java@v3
      with:
        java-version: '17'
        distribution: 'temurin'
    
    - name: Build with Maven
      run: mvn clean install
    
    - name: Run tests
      run: mvn test
    
    - name: Build Docker image
      run: docker build -t myapp:${{ github.sha }} .
    
    - name: Push to Docker Hub
      run: |
        docker login -u ${{ secrets.DOCKER_USERNAME }} -p ${{ secrets.DOCKER_PASSWORD }}
        docker push myapp:${{ github.sha }}
```

---

### 89. ¿Estrategias de despliegue?

**Blue-Green:**
- Dos ambientes idénticos (blue = actual, green = nuevo)
- Desplegar en green
- Cambiar tráfico de blue a green
- Si falla, volver a blue (rollback rápido)

**Canary:**
- Desplegar a un % pequeño de usuarios (5%)
- Monitorear métricas
- Incrementar gradualmente (10%, 50%, 100%)
- Si falla, rollback automático

**Rolling:**
- Actualizar instancias gradualmente
- 1 instancia → 2 instancias → 3 instancias...
- Sin downtime

---

### 90. ¿Herramientas CI/CD populares?
- **Jenkins:** Open source, muy configurable
- **GitHub Actions:** Integrado con GitHub
- **GitLab CI:** Integrado con GitLab
- **CircleCI:** Cloud, fácil de usar
- **Travis CI:** Open source friendly
- **Azure DevOps:** Ecosistema Microsoft

---

## Seguridad

### 91. ¿Qué es JWT (JSON Web Token)?
Token para autenticación sin estado (stateless).

**Estructura:** `header.payload.signature`

```
eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOjEyM30.hLNrJ6P3-K8nXRGb...
```

**Contenido:**
```json
// Header
{
  "alg": "HS256",
  "typ": "JWT"
}

// Payload
{
  "userId": 123,
  "role": "admin",
  "exp": 1699999999
}

// Signature (se genera con secret)
```

**Flujo:**
1. Login exitoso → Backend genera JWT
2. Frontend guarda JWT (localStorage/cookie)
3. Cada request → Frontend envía JWT en header
4. Backend valida JWT y procesa request

---

### 92. ¿Cómo implementar JWT en Spring Boot?

```java
// Dependencia
// spring-boot-starter-security + jjwt

@Configuration
@EnableWebSecurity
public class SecurityConfig {
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf().disable()
            .authorizeRequests()
                .antMatchers("/api/auth/**").permitAll()
                .anyRequest().authenticated()
            .and()
            .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);
        return http.build();
    }
}

// Generar token
public String generateToken(String username) {
    return Jwts.builder()
        .setSubject(username)
        .setIssuedAt(new Date())
        .setExpiration(new Date(System.currentTimeMillis() + 86400000)) // 24h
        .signWith(SignatureAlgorithm.HS256, SECRET_KEY)
        .compact();
}
```

---

### 93. ¿Qué es HTTPS y por qué es importante?
**HTTP + SSL/TLS = HTTPS**

**Ventajas:**
- Encripta la comunicación
- Previene ataques man-in-the-middle
- Autenticidad (certificado SSL valida identidad del servidor)

**En Spring Boot:**
```properties
server.ssl.enabled=true
server.ssl.key-store=classpath:keystore.p12
server.ssl.key-store-password=secret
```

---

### 94. ¿Qué es SQL Injection y cómo prevenirlo?
Ataque donde el usuario inyecta código SQL malicioso.

```java
// ❌ VULNERABLE
String query = "SELECT * FROM users WHERE username = '" + username + "'";
// Si username = "admin' OR '1'='1" → retorna TODOS los usuarios

// ✅ SEGURO - Usar PreparedStatement
String query = "SELECT * FROM users WHERE username = ?";
PreparedStatement stmt = conn.prepareStatement(query);
stmt.setString(1, username);

// ✅ SEGURO - JPA usa PreparedStatements automáticamente
userRepository.findByUsername(username);
```

---

### 95. ¿Qué es XSS (Cross-Site Scripting)?
Inyectar JavaScript malicioso en una página.

**Prevención:**
- Escapar contenido HTML
- Usar Content Security Policy (CSP)
- Validar y sanitizar inputs

```javascript
// ❌ VULNERABLE
document.innerHTML = userInput;

// ✅ SEGURO
document.textContent = userInput; // Escapa automáticamente
```

---

### 96. ¿Qué es CSRF (Cross-Site Request Forgery)?
Ataque donde un sitio malicioso hace requests en nombre del usuario autenticado.

**Prevención:**
- CSRF tokens (Spring Security lo hace automáticamente)
- SameSite cookies
- Verificar header Origin/Referer

```java
// Spring Boot protege automáticamente
http.csrf().csrfTokenRepository(CookieCsrfTokenRepository.withHttpOnlyFalse());
```

---

## Testing

### 97. ¿Tipos de testing?

**Unitario:**
- Prueba una unidad aislada (método, función)
- Rápido, sin dependencias
- JUnit, Mockito

**Integración:**
- Prueba interacción entre componentes
- Base de datos, APIs
- Spring Boot Test, TestContainers

**E2E (End-to-End):**
- Prueba flujo completo del usuario
- Selenium, Cypress, Playwright

---

### 98. ¿Testing en Spring Boot?

```java
@SpringBootTest
@AutoConfigureMockMvc
class UserControllerTest {
    
    @Autowired
    private MockMvc mockMvc;
    
    @MockBean
    private UserService userService;
    
    @Test
    void shouldGetUserById() throws Exception {
        User user = new User(1L, "Juan");
        when(userService.findById(1L)).thenReturn(user);
        
        mockMvc.perform(get("/api/users/1"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.name").value("Juan"));
    }
}
```

---

### 99. ¿Testing en React?

```javascript
// Jest + React Testing Library
import { render, screen, fireEvent } from '@testing-library/react';
import Counter from './Counter';

test('incrementa el contador', () => {
  render(<Counter />);
  
  const button = screen.getByText('Incrementar');
  const count = screen.getByText('0');
  
  fireEvent.click(button);
  
  expect(screen.getByText('1')).toBeInTheDocument();
});
```

---

### 100. ¿Qué es TDD (Test-Driven Development)?
Metodología donde escribes **tests antes que el código**.

**Ciclo:**
1. 🔴 **Red:** Escribe test que falla
2. 🟢 **Green:** Escribe código mínimo para pasar el test
3. 🔵 **Refactor:** Mejora el código manteniendo tests verdes

---

## Preguntas de Comportamiento/Escenarios

### 101. Optimización de consultas SQL lentas
**Estrategias:**
- Agregar **índices** en columnas de búsqueda/join
- Usar **EXPLAIN** para analizar query plan
- Evitar `SELECT *`, seleccionar solo columnas necesarias