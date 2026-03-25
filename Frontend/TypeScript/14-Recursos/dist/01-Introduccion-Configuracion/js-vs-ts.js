"use strict";
// 01-Introduccion-Configuracion/js-vs-ts.ts
Object.defineProperty(exports, "__esModule", { value: true });
// 1. Tipado Estático vs Dinámico
// JavaScript (Dinámico): Puedes cambiar el tipo de una variable en cualquier momento.
let variableDinamica = "Soy un string";
variableDinamica = 42; // Válido en TS si es 'any', pero 'let x = "texto"' inferiría string y daría error.
// TypeScript (Estático): Define el tipo y el compilador te protege.
let variableEstatica = "Soy estricta";
// variableEstatica = 42; // <-- Descomenta esto para ver el error: "Type 'number' is not assignable to type 'string'."
// 2. Detección de errores en tiempo de desarrollo
function sumar(a, b) {
    return a + b;
}
// sumar("1", 2); // Error: Argument of type 'string' is not assignable to parameter of type 'number'.
// En JS puro, esto concatenaría "12" en lugar de sumar, causando un bug silencioso.
console.log("Suma correcta:", sumar(10, 20));
// 3. Autocompletado e Intellisense
const usuario = {
    nombre: "Juan",
    edad: 30
};
// Intenta escribir "usuario." abajo y verás que el editor te sugiere 'nombre' y 'edad'.
console.log(usuario.nombre);
//# sourceMappingURL=js-vs-ts.js.map