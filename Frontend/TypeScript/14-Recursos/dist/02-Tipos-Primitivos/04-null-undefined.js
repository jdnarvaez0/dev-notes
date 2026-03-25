"use strict";
/**
 * NULL y UNDEFINED en TypeScript
 * Ver README.md para la teoría completa.
 */
Object.defineProperty(exports, "__esModule", { value: true });
// === NULL - Ausencia Intencional ===
let usuarioActual = null;
let resultado = null;
console.log("=== NULL ===");
console.log("usuarioActual:", usuarioActual);
// === UNDEFINED - Sin Valor Asignado ===
let sinInicializar;
function saludar(nombre, titulo) {
    return titulo ? `${titulo} ${nombre}` : `Hola, ${nombre}`;
}
console.log("\n=== UNDEFINED ===");
console.log("sinInicializar:", sinInicializar);
console.log(saludar("Juan"));
console.log(saludar("Juan", "Dr."));
// === DIFERENCIAS ===
console.log("\n=== DIFERENCIAS ===");
console.log("typeof null:", typeof null); // "object"
console.log("typeof undefined:", typeof undefined); // "undefined"
console.log("null == undefined:", null == undefined); // true
console.log("null === undefined:", null === undefined); // false
// === OPERADOR ?? (Nullish Coalescing) ===
console.log("\n=== OPERADOR ?? ===");
let nombre = null;
console.log("null ?? 'Invitado':", nombre ?? "Invitado");
// Diferencia con ||
let cantidad = 0;
console.log("0 || 10:", cantidad || 10); // 10
console.log("0 ?? 10:", cantidad ?? 10); // 0
let usuario = { nombre: "Ana" };
console.log("\n=== ENCADENAMIENTO OPCIONAL ===");
console.log("usuario.direccion?.calle:", usuario.direccion?.calle);
// Combinando ?. y ??
let ciudad = usuario.direccion?.ciudad ?? "No disponible";
console.log("Ciudad:", ciudad);
console.log("\n✅ Ejemplos completados");
//# sourceMappingURL=04-null-undefined.js.map