/**
 * NULL y UNDEFINED en TypeScript
 * Ver README.md para la teoría completa.
 */

// === NULL - Ausencia Intencional ===
let usuarioActual: string | null = null;
let resultado: object | null = null;

console.log("=== NULL ===");
console.log("usuarioActual:", usuarioActual);

// === UNDEFINED - Sin Valor Asignado ===
let sinInicializar: string | undefined;
function saludar(nombre: string, titulo?: string): string {
    return titulo ? `${titulo} ${nombre}` : `Hola, ${nombre}`;
}

console.log("\n=== UNDEFINED ===");
console.log("sinInicializar:", sinInicializar);
console.log(saludar("Juan"));
console.log(saludar("Juan", "Dr."));

// === DIFERENCIAS ===
console.log("\n=== DIFERENCIAS ===");
console.log("typeof null:", typeof null);           // "object"
console.log("typeof undefined:", typeof undefined); // "undefined"
console.log("null == undefined:", null == undefined);   // true
console.log("null === undefined:", null === undefined); // false

// === OPERADOR ?? (Nullish Coalescing) ===
console.log("\n=== OPERADOR ?? ===");
let nombre: string | null = null;
console.log("null ?? 'Invitado':", nombre ?? "Invitado");

// Diferencia con ||
let cantidad: number = 0;
console.log("0 || 10:", cantidad || 10);   // 10
console.log("0 ?? 10:", cantidad ?? 10);   // 0

// === ENCADENAMIENTO OPCIONAL (?.) ===
interface Usuario {
    nombre: string;
    direccion?: { calle: string; ciudad: string };
}

let usuario: Usuario = { nombre: "Ana" };
console.log("\n=== ENCADENAMIENTO OPCIONAL ===");
console.log("usuario.direccion?.calle:", usuario.direccion?.calle);

// Combinando ?. y ??
let ciudad: string = usuario.direccion?.ciudad ?? "No disponible";
console.log("Ciudad:", ciudad);

console.log("\n✅ Ejemplos completados");
