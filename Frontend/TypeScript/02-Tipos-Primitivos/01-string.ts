/**
 * ═══════════════════════════════════════════════════════════════════════════════
 *                              STRING (Cadenas de Texto)
 * ═══════════════════════════════════════════════════════════════════════════════
 * 
 * El tipo `string` representa secuencias de caracteres.
 * Ver README.md para la teoría completa.
 */

// ─────────────────────────────────────────────────────────────────────────────
// DECLARACIÓN BÁSICA
// ─────────────────────────────────────────────────────────────────────────────

// Con comillas dobles
let nombre: string = "Juan";

// Con comillas simples
let apellido: string = 'Pérez';

// Con template literals (backticks) - permite interpolación
let saludo: string = `Hola, ${nombre} ${apellido}!`;

console.log("=== DECLARACIÓN BÁSICA ===");
console.log("nombre:", nombre);
console.log("apellido:", apellido);
console.log("saludo:", saludo);


// ─────────────────────────────────────────────────────────────────────────────
// TEMPLATE LITERALS (Literales de Plantilla)
// ─────────────────────────────────────────────────────────────────────────────

// Interpolación de variables
let producto: string = "Laptop";
let precio: number = 999.99;
let mensaje: string = `El ${producto} cuesta $${precio}`;

// Expresiones dentro de template literals
let a: number = 10;
let b: number = 20;
let resultado: string = `La suma de ${a} + ${b} es ${a + b}`;

// Strings multilínea
let poema: string = `
    Roses are red,
    Violets are blue,
    TypeScript is awesome,
    And so are you!
`;

console.log("\n=== TEMPLATE LITERALS ===");
console.log(mensaje);
console.log(resultado);
console.log("Poema:", poema);


// ─────────────────────────────────────────────────────────────────────────────
// CARACTERES ESPECIALES Y ESCAPE
// ─────────────────────────────────────────────────────────────────────────────

// Comillas dentro de strings
let cita1: string = "El dijo: \"Hola mundo\"";
let cita2: string = 'It\'s a beautiful day';

// Caracteres de escape
let nuevaLinea: string = "Primera línea\nSegunda línea";
let tabulacion: string = "Columna1\tColumna2\tColumna3";
let rutaWindows: string = "C:\\Users\\documento.txt";
let backslash: string = "Esto es un backslash: \\";

console.log("\n=== CARACTERES ESPECIALES ===");
console.log("Cita con comillas:", cita1);
console.log("Cita con comillas:", cita2);
console.log("Nueva línea:");
console.log(nuevaLinea);
console.log("Tabulación:", tabulacion);
console.log("Ruta Windows:", rutaWindows);
console.log("Backslash:", backslash);


// ─────────────────────────────────────────────────────────────────────────────
// PROPIEDADES Y MÉTODOS DE STRING
// ─────────────────────────────────────────────────────────────────────────────

let texto: string = "TypeScript es genial";

console.log("\n=== PROPIEDADES Y MÉTODOS ===");
console.log("Texto original:", texto);

// Propiedad length
console.log("Longitud (.length):", texto.length);

// Conversión de mayúsculas/minúsculas
console.log("Mayúsculas (.toUpperCase()):", texto.toUpperCase());
console.log("Minúsculas (.toLowerCase()):", texto.toLowerCase());

// Búsqueda
console.log("Incluye 'Script' (.includes()):", texto.includes("Script"));
console.log("Empieza con 'Type' (.startsWith()):", texto.startsWith("Type"));
console.log("Termina con 'genial' (.endsWith()):", texto.endsWith("genial"));
console.log("Posición de 'es' (.indexOf()):", texto.indexOf("es"));

// Extracción
console.log("Subcadena 0-10 (.substring()):", texto.substring(0, 10));
console.log("Slice 0-10 (.slice()):", texto.slice(0, 10));
console.log("Caracter en posición 0 (.charAt()):", texto.charAt(0));
console.log("Caracter en posición 0 [0]:", texto[0]);

// Modificación (retorna nuevo string)
console.log("Reemplazar 'genial' por 'increíble' (.replace()):", texto.replace("genial", "increíble"));

// Dividir
let frase: string = "manzana,banana,naranja";
console.log("Split por coma (.split()):", frase.split(","));

// Eliminar espacios
let textoConEspacios: string = "   hola mundo   ";
console.log("Trim (.trim()):", `"${textoConEspacios.trim()}"`);


// ─────────────────────────────────────────────────────────────────────────────
// CONCATENACIÓN DE STRINGS
// ─────────────────────────────────────────────────────────────────────────────

let parte1: string = "Hola";
let parte2: string = "Mundo";

// Usando operador +
let concatenado1: string = parte1 + " " + parte2;

// Usando template literals (recomendado)
let concatenado2: string = `${parte1} ${parte2}`;

// Usando concat()
let concatenado3: string = parte1.concat(" ", parte2);

console.log("\n=== CONCATENACIÓN ===");
console.log("Con + :", concatenado1);
console.log("Con template literal:", concatenado2);
console.log("Con .concat():", concatenado3);


// ─────────────────────────────────────────────────────────────────────────────
// CARACTERES UNICODE
// ─────────────────────────────────────────────────────────────────────────────

let emoji: string = "TypeScript 💙";
let unicode: string = "\u0048\u006F\u006C\u0061"; // "Hola" en Unicode
let simbolos: string = "© ® ™ € £ ¥";

console.log("\n=== UNICODE ===");
console.log("Con emoji:", emoji);
console.log("Unicode escapado:", unicode);
console.log("Símbolos:", simbolos);


// ─────────────────────────────────────────────────────────────────────────────
// EJEMPLO PRÁCTICO
// ─────────────────────────────────────────────────────────────────────────────

function formatearNombre(nombre: string, apellido: string): string {
    // Capitalizar primera letra
    const nombreFormateado = nombre.charAt(0).toUpperCase() + nombre.slice(1).toLowerCase();
    const apellidoFormateado = apellido.charAt(0).toUpperCase() + apellido.slice(1).toLowerCase();

    return `${nombreFormateado} ${apellidoFormateado}`;
}

console.log("\n=== EJEMPLO PRÁCTICO ===");
console.log("Formatear 'JUAN PÉREZ':", formatearNombre("JUAN", "PÉREZ"));
console.log("Formatear 'ana garcía':", formatearNombre("ana", "garcía"));

console.log("\n✅ Ejemplos de String completados");
