# 📚 Tipos Primitivos en TypeScript

## ¿Qué son los Tipos Primitivos?

Los **tipos primitivos** son los tipos de datos más básicos y fundamentales en TypeScript. Son **inmutables** (no se pueden modificar una vez creados) y representan valores simples, no objetos.

TypeScript hereda los tipos primitivos de JavaScript y añade un **sistema de tipado estático** que permite detectar errores en tiempo de compilación, antes de ejecutar el código.

---

## 📋 Lista de Tipos Primitivos

| Tipo | Descripción | Ejemplo |
|------|-------------|---------|
| `string` | Cadenas de texto | `"Hola mundo"` |
| `number` | Números (enteros y decimales) | `42`, `3.14` |
| `boolean` | Valores verdadero/falso | `true`, `false` |
| `null` | Ausencia intencional de valor | `null` |
| `undefined` | Variable declarada sin valor | `undefined` |
| `symbol` | Identificadores únicos | `Symbol("id")` |
| `bigint` | Enteros de precisión arbitraria | `9007199254740991n` |

---

## 1️⃣ String (Cadenas de Texto)

### Definición

El tipo `string` representa secuencias de caracteres. En TypeScript, las cadenas pueden definirse con:

- Comillas simples: `'texto'`
- Comillas dobles: `"texto"`
- Template literals: `` `texto` ``

### Características

- ✅ Son **inmutables** - una vez creadas no se pueden modificar
- ✅ Tienen propiedad `.length` para obtener la longitud
- ✅ Soportan **interpolación** con template literals (`${variable}`)
- ✅ Pueden contener caracteres **Unicode**

### Sintaxis

```typescript
let nombre: string = "Juan";
let apellido: string = 'Pérez';
let saludo: string = `Hola, ${nombre}!`;
```

📁 **Archivo de ejemplos:** `01-string.ts`

---

## 2️⃣ Number (Números)

### Definición

El tipo `number` representa todos los valores numéricos, tanto **enteros** como **decimales** (punto flotante). A diferencia de otros lenguajes, TypeScript no distingue entre `int`, `float`, `double`, etc.

### Características

- ✅ Representa números de **64 bits** (estándar IEEE 754)
- ✅ Soporta notación **decimal**, **hexadecimal**, **octal** y **binaria**
- ✅ Incluye valores especiales: `Infinity`, `-Infinity`, `NaN`
- ✅ Rango seguro: `-(2^53 - 1)` a `(2^53 - 1)`

### Sintaxis

```typescript
let entero: number = 42;
let decimal: number = 3.14159;
let hexadecimal: number = 0xFF;    // 255
let binario: number = 0b1010;      // 10
```

📁 **Archivo de ejemplos:** `02-number.ts`

---

## 3️⃣ Boolean (Booleanos)

### Definición

El tipo `boolean` representa valores lógicos: **verdadero** (`true`) o **falso** (`false`). Es fundamental para el control de flujo y las condiciones.

### Características

- ✅ Solo tiene **dos valores** posibles: `true` o `false`
- ✅ Es el resultado de **operaciones de comparación**
- ✅ Se usa en condiciones: `if`, `while`, operadores ternarios
- ✅ Soporta operadores lógicos: `&&` (AND), `||` (OR), `!` (NOT)

### Sintaxis

```typescript
let esActivo: boolean = true;
let estaCompletado: boolean = false;
let esMayor: boolean = edad > 18;
```

📁 **Archivo de ejemplos:** `03-boolean.ts`

---

## 4️⃣ Null y Undefined

### Definición

#### `null`

Representa la **ausencia intencional** de cualquier valor. Se usa cuando queremos explícitamente indicar que algo no tiene valor.

#### `undefined`

Indica que una variable ha sido **declarada pero no se le ha asignado** ningún valor. Es el estado por defecto de variables no inicializadas.

### Diferencias Clave

| Aspecto | `null` | `undefined` |
|---------|--------|-------------|
| Significado | "No hay valor" (intencional) | "Valor no definido" (por defecto) |
| Uso típico | Limpiar referencias, indicar vacío | Variables no inicializadas |
| `typeof` | `"object"` (quirk de JS) | `"undefined"` |

### Sintaxis

```typescript
let usuario: string | null = null;           // Sin usuario
let valorNoDefinido: string | undefined;     // No inicializado
```

📁 **Archivo de ejemplos:** `04-null-undefined.ts`

---

## 5️⃣ Symbol (Símbolos)

### Definición

El tipo `symbol` representa un valor **único e inmutable**. Cada símbolo creado es completamente único, incluso si tienen la misma descripción.

### Características

- ✅ Cada `Symbol()` crea un **valor único**
- ✅ No se pueden convertir a otros tipos implícitamente
- ✅ Útiles como **claves de propiedades** de objetos
- ✅ Garantizan que no habrá **colisiones de nombres**

### Casos de Uso

- 🔐 Claves "privadas" en objetos
- 🏷️ Constantes únicas
- ⚙️ Metaprogramación

### Sintaxis

```typescript
let id: symbol = Symbol("id");
let otroId: symbol = Symbol("id");
console.log(id === otroId);  // false - son únicos!
```

📁 **Archivo de ejemplos:** `05-symbol.ts`

---

## 6️⃣ BigInt (Enteros Grandes)

### Definición

El tipo `bigint` representa números enteros de **precisión arbitraria**, permitiendo trabajar con valores más grandes que `Number.MAX_SAFE_INTEGER`.

### Características

- ✅ Precisión **arbitraria** para enteros
- ✅ Se crean con el sufijo `n` o `BigInt()`
- ✅ **No se pueden mezclar** con `number` directamente
- ✅ Solo soporta operaciones con **enteros** (no decimales)

### Cuándo Usar BigInt

- Criptografía
- Timestamps de alta precisión
- IDs muy grandes
- Cálculos financieros precisos

### Sintaxis

```typescript
let grande: bigint = 9007199254740991n;
let muyGrande: bigint = BigInt("123456789012345678901234567890");
```

📁 **Archivo de ejemplos:** `06-bigint.ts`

---

## 🎯 Inferencia de Tipos

TypeScript puede **inferir automáticamente** el tipo de una variable basándose en el valor asignado:

```typescript
let nombre = "Carlos";    // Tipo inferido: string
let edad = 30;            // Tipo inferido: number
let activo = true;        // Tipo inferido: boolean
```

### Recomendaciones

- ✅ Usa inferencia para variables locales cuando el tipo es obvio
- ✅ Declara tipos explícitos en parámetros de funciones
- ✅ Declara tipos explícitos en APIs públicas e interfaces

---

## ✅ Buenas Prácticas

1. **Usa tipos explícitos** en interfaces públicas y parámetros de funciones
2. **Aprovecha la inferencia** de tipos para código local
3. **Evita usar `any`** - pierde los beneficios del tipado estático
4. Usa `null` para "sin valor intencional" y `undefined` para "no inicializado"
5. **Habilita `strictNullChecks`** en `tsconfig.json` para mayor seguridad
6. Usa `bigint` solo cuando necesites números más grandes que `MAX_SAFE_INTEGER`

---

## 📁 Estructura de Archivos

```
📂 02-Tipos-Primitivos/
├── 📄 README.md           ← Este archivo (teoría)
├── 📄 01-string.ts        ← Ejemplos de string
├── 📄 02-number.ts        ← Ejemplos de number
├── 📄 03-boolean.ts       ← Ejemplos de boolean
├── 📄 04-null-undefined.ts ← Ejemplos de null y undefined
├── 📄 05-symbol.ts        ← Ejemplos de symbol
└── 📄 06-bigint.ts        ← Ejemplos de bigint
```

---

## 🚀 Cómo Ejecutar los Ejemplos

```bash
# Ejecutar un archivo específico
npx ts-node 02-Tipos-Primitivos/01-string.ts

# O desde la carpeta
cd 02-Tipos-Primitivos
npx ts-node 01-string.ts
```
