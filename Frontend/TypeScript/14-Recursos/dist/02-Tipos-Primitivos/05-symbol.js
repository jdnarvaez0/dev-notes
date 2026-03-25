"use strict";
/**
 * SYMBOL en TypeScript
 * Identificadores únicos e inmutables.
 * Ver README.md para la teoría completa.
 */
Object.defineProperty(exports, "__esModule", { value: true });
// === CREACIÓN DE SÍMBOLOS ===
let simbolo1 = Symbol();
let simbolo2 = Symbol();
let simboloDescrito = Symbol("miSimbolo");
console.log("=== CREACIÓN DE SÍMBOLOS ===");
console.log("Symbol():", simbolo1);
console.log("Symbol('miSimbolo'):", simboloDescrito);
// Cada símbolo es ÚNICO
console.log("\n=== UNICIDAD ===");
console.log("Symbol() === Symbol():", simbolo1 === simbolo2); // false
console.log("Symbol('a') === Symbol('a'):", Symbol('a') === Symbol('a')); // false
// === SÍMBOLOS COMO CLAVES DE OBJETO ===
const ID = Symbol("id");
const SECRETO = Symbol("secreto");
let usuario = {
    nombre: "Ana",
    edad: 25,
    [ID]: 12345,
    [SECRETO]: "clave-secreta"
};
console.log("\n=== COMO CLAVES DE OBJETO ===");
console.log("usuario.nombre:", usuario.nombre);
console.log("usuario[ID]:", usuario[ID]);
console.log("usuario[SECRETO]:", usuario[SECRETO]);
// Los símbolos NO aparecen en iteraciones normales
console.log("\nObject.keys():", Object.keys(usuario));
console.log("for...in no los muestra");
// Para obtener símbolos usar:
console.log("Object.getOwnPropertySymbols():", Object.getOwnPropertySymbols(usuario));
// === SÍMBOLOS GLOBALES ===
// Symbol.for() crea símbolos compartidos globalmente
let global1 = Symbol.for("app.id");
let global2 = Symbol.for("app.id");
console.log("\n=== SÍMBOLOS GLOBALES ===");
console.log("Symbol.for('app.id') === Symbol.for('app.id'):", global1 === global2); // true
// Obtener la clave de un símbolo global
console.log("Symbol.keyFor(global1):", Symbol.keyFor(global1));
// === CASO DE USO: Propiedades "Privadas" ===
const _balance = Symbol("balance");
class CuentaBancaria {
    [_balance];
    constructor(balanceInicial) {
        this[_balance] = balanceInicial;
    }
    depositar(monto) {
        this[_balance] += monto;
    }
    getBalance() {
        return this[_balance];
    }
}
const cuenta = new CuentaBancaria(1000);
cuenta.depositar(500);
console.log("\n=== EJEMPLO PRÁCTICO ===");
console.log("Balance:", cuenta.getBalance());
// El símbolo no es accesible fácilmente desde fuera
console.log("\n✅ Ejemplos de Symbol completados");
//# sourceMappingURL=05-symbol.js.map