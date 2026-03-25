# Guía de Estudio TypeScript

Esta estructura de carpetas sigue el roadmap para aprender TypeScript paso a paso.

## 01-Introduccion-Configuracion
- **Objetivo**: Entender qué es TS, diferencias con JS y cómo configurarlo.
- **Temas**: `tsconfig.json`, Compiler Options, TS vs JS.

## 02-Tipos-Primitivos
- **Objetivo**: Aprender los tipos básicos de datos.
- **Temas**: `boolean`, `number`, `string`, `void`, `undefined`, `null`, `any`, `unknown`, `never`.

## 03-Tipos-Objeto
- **Objetivo**: Estructurar datos más complejos.
- **Temas**: `Interface`, `Class`, `Enum`, `Array`, `Tuple`, `Object`.

## 04-Aserciones
- **Objetivo**: Decirle al compilador "confía en mí, sé qué tipo es este".
- **Temas**: `as const`, `as type`, `non-null assertion (!)`, `satisfies`.

## 05-Combinando-Tipos
- **Objetivo**: Crear tipos flexibles.
- **Temas**: `Union Types (|)`, `Intersection Types (&)`, `Type Aliases`, `keyof`.

## 06-Type-Guards-Narrowing
- **Objetivo**: Refinar tipos dentro de bloques de código condicionales.
- **Temas**: `instanceof`, `typeof`, `Equality`, `Truthiness`, `Type Predicates`.

## 07-Funciones
- **Objetivo**: Tipar argumentos y retornos de funciones.
- **Temas**: Typing Functions, Function Overloading.

## 08-Interfaces
- **Objetivo**: Definir contratos de código.
- **Temas**: Types vs Interfaces, Extending Interfaces, Declaration Merging.

## 09-Clases
- **Objetivo**: Programación Orientada a Objetos en TS.
- **Temas**: Constructor, Modificadores (`public`, `private`, `protected`), Abstract Classes, Herencia.

## 10-Genericos
- **Objetivo**: Crear componentes reutilizables que funcionan con varios tipos.
- **Temas**: Generic Types, Generic Constraints.

## 11-Utility-Types
- **Objetivo**: Usar herramientas integradas para transformar tipos.
- **Temas**: `Partial`, `Pick`, `Omit`, `Readonly`, `Record`, `Exclude`, `ReturnType`, etc.

## 12-Tipos-Avanzados
- **Objetivo**: Conceptos profundos para tipos dinámicos.
- **Temas**: Mapped Types, Conditional Types, Template Literal Types.

## 13-Modulos
- **Objetivo**: Organizar el código.
- **Temas**: Namespaces, Import/Export, Ambient Modules (`.d.ts`).

---
**Para empezar:** Ve a la carpeta `01-Introduccion-Configuracion` y crea tu primer archivo `.ts`.
Para ejecutar un archivo: `npx ts-node nombre-archivo.ts`
