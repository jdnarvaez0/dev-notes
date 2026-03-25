# 📝 Design Document: LeetGo (Backend API & CLI)

## 1. Introducción y Metas del Proyecto

### 1.1. Resumen Ejecutivo
El proyecto **LeetGo** es un sistema de dos partes (Backend API y CLI) desarrollado en **Go (Golang)**. Su objetivo principal es permitir a los desarrolladores descargar, organizar y probar ejercicios de estilo LeetCode directamente en su entorno local. Está diseñado con una arquitectura **multi-lenguaje** para escalar a Go, Python, Java y otros lenguajes.

### 1.2. Objetivos Principales
1.  **Backend Sólido (API):** Crear una API RESTful en Go (`github.com/jdnarvaez0/LeetGo/backend`) para servir los datos de los problemas (descripción, ejemplos, plantillas de código).
2.  **Arquitectura Escalable:** Diseñar la base de datos y la API para el soporte flexible de múltiples lenguajes mediante plantillas de código asociadas a cada problema.
3.  **Herramienta CLI Funcional:** Implementar un CLI en Go (`github.com/jdnarvaez0/LeetGo/cli`) que consuma la API para la organización de archivos (**Scaffolding**) y la ejecución de tests locales.
4.  **Práctica de Habilidades:** Demostrar dominio en el desarrollo de APIs, persistencia de datos (PostgreSQL), estructura de monorepo y desarrollo de herramientas CLI (Cobra).

---

## 2. Arquitectura del Sistema (Alto Nivel)

El sistema opera bajo un modelo Cliente-Servidor simple dentro de una arquitectura de **monorepo**.

| Componente | Tecnología Principal | Módulo Go | Responsabilidad |
| :--- | :--- | :--- | :--- |
| **Cliente (CLI)** | Go + Cobra | `.../LeetGo/cli` | Interfaz de usuario, `fetch`, `list`, `test` local. |
| **Servidor (API)** | Go + Gin | `.../LeetGo/backend` | Servidor HTTP, lógica de negocio y acceso a datos. |
| **Base de Datos** | PostgreSQL (Docker) | N/A | Fuente de verdad de los problemas y las plantillas de código. |

---

## 3. Diseño del Backend (API)

El backend manejará la lógica de datos y la persistencia en PostgreSQL, utilizando el framework **Gin** para el ruteo.

### 3.1. Estructura de la Base de Datos (PostgreSQL)

Se utilizarán dos tablas clave para soportar la funcionalidad multi-lenguaje.

| Tabla | Propósito | Campos Clave y Relaciones |
| :--- | :--- | :--- |
| **`problems`** | Datos universales del problema. | `id` (INT, PK), `slug` (VARCHAR, UNIQUE), `title`, `difficulty`, `description`, `example_input` (JSON/TEXT), `example_output` (JSON/TEXT). |
| **`templates`** | Esqueletos de código por lenguaje y problema. | `id` (SERIAL, PK), **`problem_id`** (INT, FK a `problems.id`), `language` (VARCHAR), `function_signature` (TEXT), `test_code_template` (TEXT). |

### 3.2. Modelo de Datos Go (`pkg/models/problem.go`)

```go
type Template struct {
    Language  string `json:"language"` 
    Signature string `json:"signature"`
    TestCode  string `json:"test_code"`
}

type Problem struct {
    ID            int        `json:"id"`
    Slug          string     `json:"slug"`
    Title         string     `json:"title"`
    Difficulty    string     `json:"difficulty"`
    Description   string     `json:"description"`
    ExampleInput  string     `json:"example_input"`
    ExampleOutput string     `json:"example_output"`
    
    // Lista de plantillas asociadas (resultado del JOIN en el Repositorio)
    Templates     []Template `json:"templates"` 
}