
# 📚 Índice de Apuntes: Backend Junior con Node.js

## 1. Introducción a Node.js

* **¿Qué es Node.js?** (Entorno de ejecución, motor V8)
* Historia, versiones y por qué usarlo.
* Características principales (asíncrono, event-loop, I/O no bloqueante).
* Instalación y entorno de desarrollo básico.

## 2. Fundamentos de JavaScript necesarios

* Variables, tipos de datos, funciones, objetos, arrays.
* **Promesas, async/await, callbacks**.
* Módulos de JS (`import`/`export`, CommonJS).
* Entender el **Event Loop** y la naturaleza asíncrona de Node.js.

## 3. Entorno de Node.js – Herramientas básicas

* Instalación de Node.js y uso de **npm/yarn**.
* Archivo `package.json`: dependencias, scripts.
* Uso del terminal/línea de comandos, debug básico.
* Módulos nativos de Node (`fs`, `path`, `http`, etc.).

## 4. Core de Node.js y módulos

* Módulos de Node: qué son, cómo importarlos/exportarlos.
* **Buffer, Streams, eventos**.
* Operaciones con sistema de archivos (`fs`).
* Módulo `HTTP` para crear servidores básicos.

## 5. Arquitectura de una aplicación backend básica

* Estructura de proyecto (carpetas, modularización).
* Middlewares, routing (vinculado al framework).
* Principios de diseño (separación de capas, responsabilidades).
* **Variables de entorno**, configuración.

## 6. Frameworks & librerías populares

* **Express.js**: creación de servidor HTTP, routing, middleware.
* Otras opciones/variantes que puedes explorar (Koa, NestJS, etc).
* Cómo elegir framework, cómo instalarlo y configurarlo.

## 7. APIs REST y servicios Web

* Qué es una **API REST**, métodos HTTP (`GET`, `POST`, `PUT`, `DELETE`).
* Diseño de *endpoints*, *path params*, *query params*, cuerpos de petición.
* Formatos de respuesta (JSON), **códigos de estado HTTP**.
* Manejo de errores en la API.

## 8. Bases de datos e integración

* Conexión con bases de datos relacionales (MySQL, PostgreSQL) y no relacionales (MongoDB).
* **CRUD** básico (Create, Read, Update, Delete).
* **ORMs / ODMs** (por ejemplo Sequelize, Mongoose).
* Modelado de datos, relaciones, índices.
* Buenas prácticas de persistencia.

## 9. Autenticación, autorización y seguridad

* Autenticación de usuarios (por ejemplo con **JWT – JSON Web Tokens**).
* Autorización/permisos.
* Seguridad en el backend: sanitizar *inputs*, evitar inyecciones, configurar *headers* seguros.
* Uso de *middlewares* de seguridad, *rate limiting*, **CORS**.

## 10. Testing y calidad de código

* **Pruebas unitarias**, pruebas de integración.
* Herramientas para *testing* en Node.js (por ejemplo **Mocha, Jest**).
* Herramientas de *linting/formateo* (ESLint, Prettier).
* Manejo de logs, monitoreo de errores.

## 11. Despliegue, escalabilidad y mejores prácticas

* Cómo **desplegar** una *app* Node.js en producción (Heroku, AWS, DigitalOcean, etc).
* Variables de entorno, configuración para producción vs desarrollo.
* Escalabilidad: *clustering*, balanceo de carga, caché, *web sockets* (si aplica).
* Buenas prácticas para *backend*: versionado de API, documentación, manejo de errores globales, seguridad.

## 12. Avances / Temas complementarios

* WebSockets / tiempo real.
* Microservicios.
* Performance *tuning*, *profiling*, *Memory leaks*.
* Tipos de arquitectura más avanzada.
* Uso de **Typescript** en Node (opcional).