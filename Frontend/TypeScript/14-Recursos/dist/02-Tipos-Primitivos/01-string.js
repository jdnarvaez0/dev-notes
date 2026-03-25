"use strict";
/**
 * ═══════════════════════════════════════════════════════════════════════════════
 *                              STRING (Cadenas de Texto)
 * ═══════════════════════════════════════════════════════════════════════════════
 *
 * El tipo `string` representa secuencias de caracteres.
 * Ver README.md para la teoría completa.
 */
Object.defineProperty(exports, "__esModule", { value: true });
// ─────────────────────────────────────────────────────────────────────────────
// DECLARACIÓN BÁSICA
// ─────────────────────────────────────────────────────────────────────────────
// Con comillas dobles
let nombre = "Juan";
// Con comillas simples
let apellido = 'Pérez';
// Con template literals (backticks) - permite interpolación
let saludo = `Hola, ${nombre} ${apellido}!`;
console.log("=== DECLARACIÓN BÁSICA ===");
console.log("nombre:", nombre);
console.log("apellido:", apellido);
console.log("saludo:", saludo);
// ─────────────────────────────────────────────────────────────────────────────
// TEMPLATE LITERALS (Literales de Plantilla)
// ─────────────────────────────────────────────────────────────────────────────
// Interpolación de variables
let producto = "Laptop";
let precio = 999.99;
let mensaje = `El ${producto} cuesta $${precio}`;
// Expresiones dentro de template literals
let a = 10;
let b = 20;
let resultado = `La suma de ${a} + ${b} es ${a + b}`;
// Strings multilínea
let poema = `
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
let cita1 = "El dijo: \"Hola mundo\"";
let cita2 = 'It\'s a beautiful day';
// Caracteres de escape
let nuevaLinea = "Primera línea\nSegunda línea";
let tabulacion = "Columna1\tColumna2\tColumna3";
let rutaWindows = "C:\\Users\\documento.txt";
let backslash = "Esto es un backslash: \\";
console.log("\n=== CARACTERES ESPECIALES ===");
console.log("Cita con comillas:", cita1);
console.log("Nueva línea:");
console.log(nuevaLinea);
console.log("Tabulación:", tabulacion);
console.log("Ruta Windows:", rutaWindows);
// ─────────────────────────────────────────────────────────────────────────────
// PROPIEDADES Y MÉTODOS DE STRING
// ─────────────────────────────────────────────────────────────────────────────
let texto = "TypeScript es genial";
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
let frase = "manzana,banana,naranja";
console.log("Split por coma (.split()):", frase.split(","));
// Eliminar espacios
let textoConEspacios = "   hola mundo   ";
console.log("Trim (.trim()):", `"${textoConEspacios.trim()}"`);
// ─────────────────────────────────────────────────────────────────────────────
// CONCATENACIÓN DE STRINGS
// ─────────────────────────────────────────────────────────────────────────────
let parte1 = "Hola";
let parte2 = "Mundo";
// Usando operador +
let concatenado1 = parte1 + " " + parte2;
// Usando template literals (recomendado)
let concatenado2 = `${parte1} ${parte2}`;
// Usando concat()
let concatenado3 = parte1.concat(" ", parte2);
console.log("\n=== CONCATENACIÓN ===");
console.log("Con + :", concatenado1);
console.log("Con template literal:", concatenado2);
console.log("Con .concat():", concatenado3);
// ─────────────────────────────────────────────────────────────────────────────
// CARACTERES UNICODE
// ─────────────────────────────────────────────────────────────────────────────
let emoji = "TypeScript 💙";
let unicode = "\u0048\u006F\u006C\u0061"; // "Hola" en Unicode
let simbolos = "© ® ™ € £ ¥";
console.log("\n=== UNICODE ===");
console.log("Con emoji:", emoji);
console.log("Unicode escapado:", unicode);
console.log("Símbolos:", simbolos);
// ─────────────────────────────────────────────────────────────────────────────
// EJEMPLO PRÁCTICO
// ─────────────────────────────────────────────────────────────────────────────
function formatearNombre(nombre, apellido) {
    // Capitalizar primera letra
    const nombreFormateado = nombre.charAt(0).toUpperCase() + nombre.slice(1).toLowerCase();
    const apellidoFormateado = apellido.charAt(0).toUpperCase() + apellido.slice(1).toLowerCase();
    return `${nombreFormateado} ${apellidoFormateado}`;
}
console.log("\n=== EJEMPLO PRÁCTICO ===");
console.log("Formatear 'JUAN PÉREZ':", formatearNombre("JUAN", "PÉREZ"));
console.log("Formatear 'ana garcía':", formatearNombre("ana", "garcía"));
console.log("\n✅ Ejemplos de String completados");
//# sourceMappingURL=01-string.js.map