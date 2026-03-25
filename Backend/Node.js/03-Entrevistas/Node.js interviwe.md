### 1. Ventajas y desventajas de usar Node.js
==Ventajas==
- **E/S Asíncrona y No Bloqueante (El Event Loop)**
	- Esta es **la ventaja más importante**. En lugar de que un hilo espere a que una operación (como leer un archivo o consultar una base de datos) termine, Node.js delega esa tarea y sigue atendiendo otras peticiones. Cuando la tarea termina, "avisa" al hilo principal.
- **Rendimiento (Motor V8 de Google)**
	- Node.js se ejecuta sobre el motor V8 de Google (el mismo que usa Chrome), que compila JavaScript a código máquina nativo. Esto lo hace muy rápido, especialmente para operaciones que no son de cálculo intensivo.
- **JavaScript "Full-Stack"**
- **Ideal para Microservicios y Escalabilidad**
	- Node.js es ligero y tiene un tiempo de arranque muy rápido. Esto lo hace perfecto para arquitecturas de **microservicios**, donde puedes tener muchos servicios pequeños que se comunican entre sí. Es muy fácil escalar horizontalmente (añadiendo más máquinas/contenedores).
==Desventajas==
- **Pobre Rendimiento en Tareas "CPU-bound**"
	- Node.js es (mayoritariamente) **single-threaded** (de un solo hilo). Si tienes una tarea que requiere mucho cálculo de CPU (ej. comprimir un video, encriptar archivos grandes, hacer cálculos matemáticos complejos), esa tarea **bloqueará el hilo principal**.
	- **Impacto:** Mientras el hilo está bloqueado calculando, Node.js no puede atender _ninguna otra petición_. Toda tu API se "congela" hasta que ese cálculo termine
- **Complejidad de la Asincronía (El "Callback Hell")**
	- **Antes:** Se sufría el "Callback Hell" (un infierno de _callbacks_ anidados).
	- **Ahora:** Esto está mayormente solucionado con **Promises** y, sobre todo, con **`async/await`**. Sin embargo, un mal manejo de errores en una promesa puede "tragarse" un error silenciosamente o, peor, crashear el servidor si no se usa `try...catch` adecuadamente.
### 2. Conceptos Claves de Node.js
- **El Event Loop (Bucle de Eventos)**
	- Es el mecanismo que permite a Node.js ser asíncrono y no bloqueante, a pesar de ser (mayoritariamente) de un solo hilo.
- **E/S Asíncrona y No Bloqueante (Non-Blocking I/O)**
	- **Bloqueante (Síncrono):** Sería: "Voy a leer este archivo. (Espero 5 segundos)... Listo, ya lo leí. Ahora sigo con mi vida". El programa se congela.
	- **No Bloqueante (Asíncrono):** Es: "Voy a empezar a leer este archivo. Mientras se lee, sigo haciendo otras cosas. Avísame (con un _callback_ o _Promise_) cuando termines".
- **Naturaleza "Single-Threaded" (Un solo hilo)**
	- Por defecto, todo tu código JavaScript se ejecuta en **un único hilo principal**.
- **Sistema de Módulos (CommonJS)**
	- **CommonJS** = require() & module.exports
	- **module ES6** = import / export
- **El Ecosistema: npm y `package.json`**
	- **npm (Node Package Manager):** Es la herramienta de línea de comandos que usas para instalar, gestionar y publicar paquetes (librerías) de terceros (como Express, Nodemon, Jest, etc.).
- **`package.json`:** Es el "manifiesto" de tu proyecto. Es un archivo JSON que define:
	- **`"name"`** y **`"version"`**: Información básica del proyecto.
    - **`"dependencies"`**: Las librerías que tu aplicación necesita para funcionar en producción (ej. `express`).    
	- **`"devDependencies"`**: Librerías que solo usas para desarrollar (ej. `nodemon` para reiniciar el servidor, o `jest` para testing).    
	- **`"scripts"`**: Atajos de comandos (ej. `npm start` para ejecutar `node index.js`)
### 3. ¿Qué es un _endpoint_ de una API?
- Un **endpoint** (o "punto final") es una URL específica donde una API puede recibir peticiones y enviar respuestas.
	- La **API** es el menú completo (te dice _qué_ puedes pedir).
	- Un **Endpoint** es un plato específico en ese menú (ej. "Pedir Hamburguesa").
	Un endpoint se define principalmente por dos cosas:
	1. **La URL:** La dirección única para acceder al recurso.	    
	2. **El Método HTTP (Verbo):** La acción que quieres realizar sobre ese recurso.
### 4. Puedes explicar la diferencia entre las bases de datos SQL y NoSQL

Sí, la diferencia fundamental radica en cómo **estructuran** y **almacenan** los datos.
- **SQL** son bases de datos **relacionales**.    
- **NoSQL** son bases de datos **no relacionales**.

Piénsalo de esta manera:
- **SQL (Relacional)** es como una **hoja de cálculo de Excel (una tabla)**. Tienes filas y columnas bien definidas (un "esquema"). Si tu tabla tiene columnas para `ID`, `Nombre` y `Email`, _cada_ fila _debe_ tener esos datos y respetar ese formato.
- **NoSQL (No Relacional)** es como una **carpeta llena de documentos JSON**. Un documento puede tener `Nombre` y `Email`. Otro documento puede tener `Nombre`, `Email` y `Hobbies`. Es flexible; la estructura no es rígida.
### 5. Qué es una API RESTful y cuáles son sus principios fundamentales?
Una **API RESTful** es un estilo de arquitectura para construir servicios web. No es un estándar, sino un conjunto de reglas.

Se basa en la idea de que todo es un **recurso** (como un "usuario" o un "producto"). Para interactuar con esos recursos, usamos los **verbos HTTP** (`GET`, `POST`, `PUT`, `DELETE`) sobre **URLs** específicas (los _endpoints_).

Sus principios clave son:

1. **Cliente-Servidor:** El cliente (frontend) y el servidor (backend) están totalmente separados.    
2. **Stateless (Sin Estado):** El servidor no guarda el estado del cliente. Cada petición debe incluir toda la información necesaria (como un token de autenticación).    
3. **Interfaz Uniforme:** Usar URLs para identificar recursos (`/users/123`), verbos HTTP para definir la acción (`DELETE /users/123`), y códigos de estado para las respuestas (`200 OK`, `404 Not Found`).    
4. **Cacheable:** Las respuestas deben poder guardarse en caché (por el cliente o un intermediario) para mejorar el rendimiento.
### 6. Puedes describir un ciclo típico de petición/respuesta HTTP?
Imagina que quieres ver el perfil de un usuario en un sitio web.

 ##### 1. **La Petición (Request) del Cliente**
Tu navegador (el **cliente**) "arma" un paquete de texto plano (la petición HTTP) y lo envía al servidor. Esta petición tiene varias partes:
- **Línea de Inicio:** Contiene dos cosas clave:    
    - El **Método HTTP:** La acción que quieres hacer. (Ej: `GET`, porque quieres _obtener_ datos).       
    - La **URL:** El _endpoint_ al que le pides los datos. (Ej: `/users/123`).
- **Cabeceras (Headers):** Metadatos sobre la petición. (Ej: `Host: api.ejemplo.com`, `Authorization: Bearer [token_jwt]`, `Accept: application/json`).    
- **Cuerpo (Body):** (Opcional) Si estuvieras enviando datos (como con `POST` o `PUT`), aquí iría un JSON con la información. Para un `GET`, el cuerpo va vacío.

 ##### 2. **El Servidor Procesa**
 El **servidor** (tu API de Node.js) recibe esta petición.
3. Lee el método (`GET`) y la URL (`/users/123`).
4. Tu router (como el de Express.js) dice: "¡Ah! Esta petición va a mi función `getUserById`".
5. La función se ejecuta: busca al usuario `123` en la base de datos, comprueba permisos, etc.

 ##### **3. La Respuesta (Response) del Servidor**
Una vez que el servidor tiene los datos (o un error), "arma" una respuesta HTTP y la envía de vuelta al cliente. Esta respuesta también tiene partes:
- **Línea de Estado:** Lo más importante. (Ej: `HTTP/1.1 200 OK`). Si no encontrara al usuario, diría `404 Not Found`.    
- **Cabeceras (Headers):** Metadatos sobre la respuesta. (Ej: `Content-Type: application/json`, `Date: ...`).    
- **Cuerpo (Body):** Los datos que el cliente pidió, usualmente en formato **JSON**. (Ej: `{"id": 123, "name": "Juan Perez", "email": "juan@correo.com"}`).

##### 4. El Cliente Recibe
El navegador (cliente) recibe la respuesta. Ve el `200 OK`, lee el JSON del cuerpo y usa esos datos para renderizar la página del perfil de Juan Pérez.

Y así se completa el ciclo.

### 7. Cómo manejarías la subida de archivos en una aplicación web?

### 8. ¿Qué tipo de pruebas escribirías para un nuevo endpoint de API?
- #### **Pruebas Unitarias (Unit Tests)**
	Prueban la lógica de negocio de forma aislada, sin dependencias externas.
- #### **Pruebas de Integración (Integration Tests)**
	Verifican que el endpoint funcione correctamente con sus dependencias (BD, servicios externos, etc.)
- #### **Pruebas End-to-End (E2E)**
	Prueban el flujo completo desde la petición HTTP hasta la respuesta.

### 9. ¿Cómo abordas el versionado de API en tus proyectos?
Hay varias formas en las que puedes manejar el versionado de API, pero las más comunes son:
* **Mantener la versión en la URL:** Ya sea como un atributo de la URL (ej. /tu-api/usuarios?v=1) o como parte de la URL (ej. /v1/tu-api/usuarios). En ambas situaciones, la versión es claramente visible para el desarrollador que usa la API.
* **Usar una cabecera (header) personalizada:** Otra opción es tener una cabecera personalizada (como `api-version`) donde el desarrollador debe especificar la versión de tu API que pretende usar.

### 10. Cómo proteges un servidor de ataques de inyección SQL?
* **Sentencias preparadas (Prepared statements) con consultas parametrizadas.** Esta es probablemente la forma más efectiva, ya que la realiza una biblioteca o framework, y todo lo que tienes que do es escribir tus consultas dejando marcadores de posición (placeholders) donde irán los datos, y luego, en un lugar separado, proporcionar los datos reales.
* **Usar un ORM (Object-Relational Mapping).** Estos frameworks te permiten abstraer la interacción con tu base de datos y crean las consultas SQL por ti, teniendo en cuenta todos los asuntos de seguridad en torno a esa interacción.
* **Escapar datos.** Si quieres hacerlo manualmente, puedes encargarte de escapar los caracteres especiales que podrían romper cómo construyes tus consultas SQL. Mantener una lista de caracteres prohibidos (blacklist) para escapar en esta situación es una buena idea, para que puedas revisarlos programáticamente.
### 11. ¿Qué es la contenerización (containerization) y cómo beneficia al desarrollo backend?
Es un método de virtualización ligero para empaquetar aplicaciones y sus dependencias, asegurando entornos consistentes en diferentes sistemas. En realidad, es un beneficio para el desarrollo backend porque proporciona aislamiento y portabilidad al simplificar los procesos de despliegue y reducir conflictos entre versiones de software y configuraciones.
### 12. Qué medidas tomarías para asegurar una API recién desarrollada?
Hay muchas formas de asegurar una API, aquí algunas de las más comunes:
* Añadir un método de autenticación, como **OAuth, JWT, Bearer tokens**, autenticación basada en sesión, y otros.
* Usar **HTTPS** para encriptar la transferencia de datos entre el cliente y el servidor.
* Configurar políticas **CORS** fuertes para evitar solicitudes no deseadas.
* Establecer una lógica de autorización fuerte, para asegurar que los clientes solo accedan a los recursos a los que tienen acceso.
### 13. Cómo escalarías una aplicación backend durante un aumento repentino de tráfico?
La forma más común de escalar una aplicación backend durante aumentos de tráfico es tener múltiples instancias de la aplicación detrás de un **balanceador de carga (load balancer)**, y cuando ocurre el aumento de tráfico, simplemente añadir más instancias de la aplicación. Esto se conoce como **escalado horizonta**l y funciona mejor cuando la aplicación backend es *stateless* (sin estado).
### 14. Qué herramientas y técnicas usas para depurar (debug) una aplicación backend?
Si la aplicación backend que se está depurando está en la máquina de desarrollo local, una solución simple sería usar el propio IDE. La mayoría de los IDEs modernos, como IntelliJ, Eclipse y otros, tienen capacidades de depuración integradas.
Sin embargo, si la aplicación backend está en el servidor, tendrás que usar otras técnicas, como el *logging* (registro de eventos), que puedes hacer con bibliotecas de logging. O, puedes usar herramientas más complejas como JProfiler o NewRelic.
### 15. Cómo te aseguras de que tu código backend sea mantenible y fácil de entender?