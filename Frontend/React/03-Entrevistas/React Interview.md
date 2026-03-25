### **1. ¿Qué es React y cuáles son sus características principales?**

**Respuesta:**  
React es una biblioteca de JavaScript desarrollada por Facebook para construir interfaces de usuario. Sus características principales incluyen:

- Componentes reutilizables.
- Virtual DOM para mejorar el rendimiento.
- Unidirectional data flow (flujo de datos unidireccional).
- JSX para escribir HTML dentro de JavaScript.

---

### **2. ¿Qué es JSX?**

**Respuesta:**  
JSX (JavaScript XML) es una extensión de sintaxis que permite escribir código similar a HTML dentro de archivos JavaScript. React lo convierte en llamadas a `React.createElement()`.

---

### **3. ¿Cuál es la diferencia entre un componente funcional y un componente de clase?**

**Respuesta:**

- **Componente funcional:** Funciones de JavaScript que devuelven JSX. Antes no manejaban estado ni ciclo de vida (antes de los Hooks).
- **Componente de clase:** Clases de ES6 que extienden `React.Component`. Tienen métodos como `render`, `componentDidMount`, etc.

Ahora se prefieren los componentes funcionales con Hooks.

---

### **4. ¿Qué son los Hooks en React?**

**Respuesta:**  
Los Hooks son funciones que permiten usar estado y otras características de React en componentes funcionales. Ejemplos comunes:

- `useState`: para manejar el estado local.
- `useEffect`: para manejar efectos secundarios (como llamadas a APIs).
- `useContext`: para acceder al contexto de la aplicación.

---

### **5. ¿Qué hace `useEffect` y cuándo se ejecuta?**

**Respuesta:**  
`useEffect` permite ejecutar efectos secundarios (como suscripciones, llamadas a API) en componentes funcionales. Se ejecuta:

- **Después del renderizado**.
- **Opcionalmente con dependencias** para controlar cuándo se ejecuta.

---

### **6. ¿Qué es el Virtual DOM y cómo funciona?**

**Respuesta:**  
El Virtual DOM es una representación ligera del DOM real. React actualiza el Virtual DOM y luego compara con el DOM real (reconciliación) para aplicar solo los cambios necesarios, lo que mejora el rendimiento.

---

### **7. ¿Qué es el estado (state) y las propiedades (props)?**

**Respuesta:**

- **Props:** Datos que se pasan de un componente padre a un hijo. Son inmutables.
- **State:** Datos internos de un componente que pueden cambiar y causar una re-renderización.

---

### **8. ¿Qué es el ciclo de vida de un componente en React?**

**Respuesta:**  
En componentes de clase:

- **Montaje:** `constructor`, `render`, `componentDidMount`.
- **Actualización:** `componentDidUpdate`.
- **Desmontaje:** `componentWillUnmount`.

En componentes funcionales, `useEffect` cubre la mayoría de estos eventos.

---

### **9. ¿Cómo se maneja el estado global en React?**

**Respuesta:**  
Opciones comunes:

- `Context API` de React.
- Bibliotecas externas como Redux, Zustand o MobX.

---

### **10. ¿Qué es React Router y para qué se usa?**

**Respuesta:**  
React Router es una biblioteca que permite manejar la navegación y rutas en aplicaciones React de una sola página (SPA).

---

### **11. ¿Qué son los componentes controlados y no controlados?**

**Respuesta:**

- **Controlados:** El valor del formulario está controlado por el estado de React (usando `useState`).
- **No controlados:** El DOM maneja el estado del formulario (menos comunes, más difíciles de manejar).

---

### **12. ¿Cómo optimizas el rendimiento en una aplicación React?**

**Respuesta:**

- Usar `React.memo` para evitar re-renderizados innecesarios.
- `useMemo` y `useCallback` para memorizar valores y funciones.
- Lazy loading con `React.lazy` y `Suspense`.
- División de código (code splitting).
- Evitar objetos y funciones inline en props.

---

### **13. ¿Qué es `key` en React y por qué es importante?**

**Respuesta:**  
`key` es un atributo especial que ayuda a React a identificar qué elementos han cambiado, se agregaron o se eliminaron en una lista. Debe ser único entre hermanos.

---

### **14. ¿Qué es el contexto (Context) en React?**

**Respuesta:**  
Context es una API de React que permite compartir datos (como temas, usuario, etc.) entre componentes sin pasar props manualmente en cada nivel.

---

### **15. ¿Qué son los custom hooks y para qué sirven?**

**Respuesta:**  
Son funciones que reutilizan lógica con estado entre componentes. Comienzan con `use` y pueden usar otros hooks.

### USER
eres experto en React.js,

que preguntas suelen hacer en una entrevista tecnica? haz una lista con las respuestas 

### ASSISTANT
Claro, aquí tienes una lista de preguntas comunes en entrevistas técnicas para React.js, junto con respuestas breves y concisas. Esta lista está orientada a diferentes niveles, desde junior hasta senior, y cubre temas fundamentales y avanzados.

---

### **1. ¿Qué es React y cuáles son sus características principales?**
**Respuesta:**  
React es una biblioteca de JavaScript desarrollada por Facebook para construir interfaces de usuario. Sus características principales incluyen:
- Componentes reutilizables.
- Virtual DOM para mejorar el rendimiento.
- Unidirectional data flow (flujo de datos unidireccional).
- JSX para escribir HTML dentro de JavaScript.

---

### **2. ¿Qué es JSX?**
**Respuesta:**  
JSX (JavaScript XML) es una extensión de sintaxis que permite escribir código similar a HTML dentro de archivos JavaScript. React lo convierte en llamadas a `React.createElement()`.

---

### **3. ¿Cuál es la diferencia entre un componente funcional y un componente de clase?**
**Respuesta:**
- **Componente funcional:** Funciones de JavaScript que devuelven JSX. Antes no manejaban estado ni ciclo de vida (antes de los Hooks).
- **Componente de clase:** Clases de ES6 que extienden `React.Component`. Tienen métodos como `render`, `componentDidMount`, etc.

Ahora se prefieren los componentes funcionales con Hooks.

---

### **4. ¿Qué son los Hooks en React?**
**Respuesta:**  
Los Hooks son funciones que permiten usar estado y otras características de React en componentes funcionales. Ejemplos comunes:
- `useState`: para manejar el estado local.
- `useEffect`: para manejar efectos secundarios (como llamadas a APIs).
- `useContext`: para acceder al contexto de la aplicación.

---

### **5. ¿Qué hace `useEffect` y cuándo se ejecuta?**
**Respuesta:**  
`useEffect` permite ejecutar efectos secundarios (como suscripciones, llamadas a API) en componentes funcionales. Se ejecuta:
- **Después del renderizado**.
- **Opcionalmente con dependencias** para controlar cuándo se ejecuta.

---

### **6. ¿Qué es el Virtual DOM y cómo funciona?**
**Respuesta:**  
El Virtual DOM es una representación ligera del DOM real. React actualiza el Virtual DOM y luego compara con el DOM real (reconciliación) para aplicar solo los cambios necesarios, lo que mejora el rendimiento.

---

### **7. ¿Qué es el estado (state) y las propiedades (props)?**
**Respuesta:**
- **Props:** Datos que se pasan de un componente padre a un hijo. Son inmutables.
- **State:** Datos internos de un componente que pueden cambiar y causar una re-renderización.

---

### **8. ¿Qué es el ciclo de vida de un componente en React?**
**Respuesta:**  
En componentes de clase:
- **Montaje:** `constructor`, `render`, `componentDidMount`.
- **Actualización:** `componentDidUpdate`.
- **Desmontaje:** `componentWillUnmount`.

En componentes funcionales, `useEffect` cubre la mayoría de estos eventos.

---

### **9. ¿Cómo se maneja el estado global en React?**
**Respuesta:**  
Opciones comunes:
- `Context API` de React.
- Bibliotecas externas como Redux, Zustand o MobX.

---

### **10. ¿Qué es React Router y para qué se usa?**
**Respuesta:**  
React Router es una biblioteca que permite manejar la navegación y rutas en aplicaciones React de una sola página (SPA).

---

### **11. ¿Qué son los componentes controlados y no controlados?**
**Respuesta:**
- **Controlados:** El valor del formulario está controlado por el estado de React (usando `useState`).
- **No controlados:** El DOM maneja el estado del formulario (menos comunes, más difíciles de manejar).

---

### **12. ¿Cómo optimizas el rendimiento en una aplicación React?**
**Respuesta:**  
- Usar `React.memo` para evitar re-renderizados innecesarios.
- `useMemo` y `useCallback` para memorizar valores y funciones.
- Lazy loading con `React.lazy` y `Suspense`.
- División de código (code splitting).
- Evitar objetos y funciones inline en props.

---

### **13. ¿Qué es `key` en React y por qué es importante?**
**Respuesta:**  
`key` es un atributo especial que ayuda a React a identificar qué elementos han cambiado, se agregaron o se eliminaron en una lista. Debe ser único entre hermanos.

---

### **14. ¿Qué es el contexto (Context) en React?**
**Respuesta:**  
Context es una API de React que permite compartir datos (como temas, usuario, etc.) entre componentes sin pasar props manualmente en cada nivel.

---

### **15. ¿Qué son los custom hooks y para qué sirven?**
**Respuesta:**  
Son funciones que reutilizan lógica con estado entre componentes. Comienzan con `use` y pueden usar otros hooks.

---

¿Quieres que te prepare preguntas específicas para un nivel (junior, mid, senior) o situaciones de código (code challenges)?

### USER
si, creo que las preguntas son mas para un junior, puedes agregar mas? 

### ASSISTANT
¡Perfecto! Aquí tienes una **lista ampliada de preguntas técnicas para una entrevista de React.js orientada a nivel junior**, con respuestas claras y fáciles de entender. Son preguntas que buscan evaluar conocimientos básicos y comprensión de conceptos fundamentales.

---

### **16. ¿Qué es un componente en React?**
**Respuesta:**  
Un componente es una pieza reutilizable de código que devuelve elementos de la interfaz. Puede ser funcional o de clase.

---

### **17. ¿Cómo defines un componente funcional?**
**Respuesta:**  
```jsx
function MiComponente() {
  return <h1>Hola Mundo</h1>;
}
```

---

### **18. ¿Cómo defines un componente funcional con JSX?**
**Respuesta:**  
Usando una función que devuelve JSX, como en el ejemplo anterior.

---

### **19. ¿Qué es `npm` y qué comando usarías para crear una app en React?**
**Respuesta:**  
`npm` es el gestor de paquetes de Node.js. Para crear una app en React, se usa:
```bash
npx create-react-app nombre-de-la-app
```

---

### **20. ¿Cómo puedes pasar datos de un componente padre a un hijo?**
**Respuesta:**  
Usando **props**.

---

### **21. ¿Qué es un evento en React y cómo lo manejas?**
**Respuesta:**  
Es una acción del usuario (click, submit, etc.). Se maneja con funciones pasadas como props, como `onClick`, `onSubmit`, etc.

---

### **22. ¿Cómo manejas el estado en un componente funcional?**
**Respuesta:**  
Usando el Hook `useState`:
```jsx
const [contador, setContador] = useState(0);
```

---

### **23. ¿Qué es un Hook?**
**Respuesta:**  
Una función especial que permite “enganchar” con el estado y el ciclo de vida de React desde componentes funcionales.

---

### **24. ¿Qué es un arreglo de dependencias en `useEffect`?**
**Respuesta:**  
Es el segundo argumento opcional de `useEffect`. Define cuándo se debe ejecutar el efecto (cuando cambian las variables del arreglo).

---

### **25. ¿Qué sucede si no pasas dependencias a `useEffect`?**
**Respuesta:**  
Se ejecuta en cada renderizado del componente.

---

### **26. ¿Qué sucede si pasas un arreglo vacío `[]` a `useEffect`?**
**Respuesta:**  
Solo se ejecuta una vez, al montar el componente (similar a `componentDidMount`).

---

### **27. ¿Qué es un evento sintético en React?**
**Respuesta:**  
Es una envoltura alrededor del evento nativo del navegador. Es compatible entre navegadores.

---

### **28. ¿Cómo puedes condicionalmente renderizar un componente?**
**Respuesta:**  
Usando operadores como `&&` o `? :`:
```jsx
{usuario && <h1>Hola {usuario.nombre}</h1>}
```

---

### **29. ¿Cómo puedes renderizar listas en React?**
**Respuesta:**  
Usando el método `map()` y asignando una `key` única a cada elemento.

---

### **30. ¿Por qué es importante la `key` en una lista?**
**Respuesta:**  
Ayuda a React a identificar qué elementos han cambiado, añadido o eliminado. Debe ser única.

---

### **31. ¿Qué es una condición falsy en React?**
**Respuesta:**  
Valores como `null`, `undefined`, `false`, `""`, `0`, etc., que no se renderizan en JSX.

---

### **32. ¿Cómo puedes usar estilos en React?**
**Respuesta:**  
- Con `className` en lugar de `class`.
- Archivos CSS normales.
- Estilos en línea con `style={{}}`.
- Bibliotecas como Styled Components o Emotion.

---

### **33. ¿Qué es `className` y por qué no usamos `class`?**
**Respuesta:**  
`class` es una palabra reservada en JavaScript, por eso se usa `className` en JSX.

---

### **34. ¿Qué es un evento de formulario y cómo lo controlas?**
**Respuesta:**  
Se usa `onChange` para capturar cambios en inputs, y se actualiza el estado del componente.

---

### **35. ¿Qué es un componente hijo?**
**Respuesta:**  
Un componente que se renderiza dentro de otro componente.

---

### **36. ¿Cómo puedes evitar que un formulario recargue la página?**
**Respuesta:**  
Con `event.preventDefault()` en el handler del evento `onSubmit`.

---

### **37. ¿Qué es un componente de orden superior (HOC)?**
**Respuesta:**  
Una función que toma un componente y devuelve uno nuevo con funcionalidad adicional. No es común hoy en día, se prefiere usar Hooks.

---

### **38. ¿Qué es un Fragment en React?**
**Respuesta:**  
Permite agrupar elementos sin agregar nodos extra al DOM:
```jsx
<>
  <h1>Hola</h1>
  <p>Mundo</p>
</>
```

---

### **39. ¿Qué es el DOM en React?**
**Respuesta:**  
El DOM (Document Object Model) es la representación del HTML en el navegador. React usa una versión virtual de este para optimizar actualizaciones.

---

### **40. ¿Qué es el estado local en un componente?**
**Respuesta:**  
Es un objeto que contiene datos que pueden cambiar a lo largo del ciclo de vida del componente.

---

### **41. ¿Qué es un componente sin estado?**
**Respuesta:**  
Un componente que solo recibe props y devuelve JSX, sin manejar su propio estado.

---

### **42. ¿Qué es un evento de ciclo de vida?**
**Respuesta:**  
En componentes de clase, métodos como `componentDidMount`, `componentDidUpdate`, etc. En componentes funcionales, se logra con `useEffect`.

---

### **43. ¿Cómo puedes manejar errores en React?**
**Respuesta:**  
Con `Error Boundary`, un componente de clase que captura errores de otros componentes hijos.

---

### **44. ¿Qué es una referencia (`ref`) y cuándo se usa?**
**Respuesta:**  
Permite acceder directamente a un nodo del DOM o a una instancia de componente. Se usa con `useRef`.

---

### **45. ¿Qué es un componente de función pura?**
**Respuesta:**  
Un componente que no tiene estado ni métodos de ciclo de vida. Solo recibe props y devuelve JSX.

---

¿Quieres que ahora las organice por temas (estado, eventos, rendimiento, etc.) o que agregue ejercicios de código?