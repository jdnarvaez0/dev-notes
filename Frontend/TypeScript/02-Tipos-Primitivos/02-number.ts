/**
 * ═══════════════════════════════════════════════════════════════════════════════
 *                              NUMBER (Números)
 * ═══════════════════════════════════════════════════════════════════════════════
 * 
 * El tipo `number` representa todos los valores numéricos.
 * Ver README.md para la teoría completa.
 */

// ─────────────────────────────────────────────────────────────────────────────
// NÚMEROS ENTEROS
// ─────────────────────────────────────────────────────────────────────────────

let enteroPositivo: number = 42;
let enteroNegativo: number = -100;
let cero: number = 0;

console.log("=== NÚMEROS ENTEROS ===");
console.log("Entero positivo:", enteroPositivo);
console.log("Entero negativo:", enteroNegativo);
console.log("Cero:", cero);


// ─────────────────────────────────────────────────────────────────────────────
// NÚMEROS DECIMALES (Punto Flotante)
// ─────────────────────────────────────────────────────────────────────────────

let pi: number = 3.14159;
let decimalNegativo: number = -0.5;
let decimalPequeno: number = 0.000001;

console.log("\n=== NÚMEROS DECIMALES ===");
console.log("Pi:", pi);
console.log("Decimal negativo:", decimalNegativo);
console.log("Decimal pequeño:", decimalPequeno);


// ─────────────────────────────────────────────────────────────────────────────
// NOTACIONES ESPECIALES
// ─────────────────────────────────────────────────────────────────────────────

// Hexadecimal (base 16) - prefijo 0x
let hexadecimal: number = 0xFF;        // 255 en decimal
let colorRojo: number = 0xFF0000;      // Color rojo en hex

// Octal (base 8) - prefijo 0o
let octal: number = 0o77;              // 63 en decimal
let permisos: number = 0o755;          // Permisos Unix

// Binario (base 2) - prefijo 0b
let binario: number = 0b1010;          // 10 en decimal
let flags: number = 0b11110000;        // 240 en decimal

console.log("\n=== NOTACIONES ESPECIALES ===");
console.log("Hexadecimal 0xFF =", hexadecimal);
console.log("Color rojo 0xFF0000 =", colorRojo);
console.log("Octal 0o77 =", octal);
console.log("Permisos 0o755 =", permisos);
console.log("Binario 0b1010 =", binario);
console.log("Flags 0b11110000 =", flags);


// ─────────────────────────────────────────────────────────────────────────────
// NOTACIÓN CIENTÍFICA
// ─────────────────────────────────────────────────────────────────────────────

let millon: number = 1e6;              // 1,000,000
let milMillones: number = 1e9;         // 1,000,000,000
let pequeno: number = 1e-6;            // 0.000001
let avogadro: number = 6.022e23;       // Número de Avogadro

console.log("\n=== NOTACIÓN CIENTÍFICA ===");
console.log("1e6 (un millón):", millon);
console.log("1e9 (mil millones):", milMillones);
console.log("1e-6:", pequeno);
console.log("6.022e23 (Avogadro):", avogadro);


// ─────────────────────────────────────────────────────────────────────────────
// SEPARADORES NUMÉRICOS (ES2021)
// ─────────────────────────────────────────────────────────────────────────────

// El guión bajo mejora la legibilidad, no afecta el valor
let millonLegible: number = 1_000_000;
let creditCard: number = 1234_5678_9012_3456;
let bytes: number = 0xFF_FF_FF_FF;
let binarioLegible: number = 0b1111_0000_1111_0000;

console.log("\n=== SEPARADORES NUMÉRICOS ===");
console.log("1_000_000 =", millonLegible);
console.log("Tarjeta 1234_5678_9012_3456 =", creditCard);
console.log("Bytes 0xFF_FF_FF_FF =", bytes);
console.log("Binario 0b1111_0000_1111_0000 =", binarioLegible);


// ─────────────────────────────────────────────────────────────────────────────
// VALORES ESPECIALES
// ─────────────────────────────────────────────────────────────────────────────

let infinito: number = Infinity;
let infinitoNegativo: number = -Infinity;
let noEsNumero: number = NaN;          // Not a Number

// Infinity se obtiene en divisiones por cero
let division: number = 1 / 0;

// NaN se obtiene en operaciones inválidas
let invalido: number = 0 / 0;
let parseInvalido: number = parseInt("abc");

console.log("\n=== VALORES ESPECIALES ===");
console.log("Infinity:", infinito);
console.log("-Infinity:", infinitoNegativo);
console.log("NaN:", noEsNumero);
console.log("1 / 0 =", division);
console.log("0 / 0 =", invalido);
console.log("parseInt('abc') =", parseInvalido);

// Verificar valores especiales
console.log("\n--- Verificaciones ---");
console.log("isFinite(100):", isFinite(100));
console.log("isFinite(Infinity):", isFinite(Infinity));
console.log("isNaN(NaN):", isNaN(NaN));
console.log("isNaN(100):", isNaN(100));


// ─────────────────────────────────────────────────────────────────────────────
// LÍMITES DE NUMBER
// ─────────────────────────────────────────────────────────────────────────────

console.log("\n=== LÍMITES DE NUMBER ===");
console.log("MAX_VALUE:", Number.MAX_VALUE);
console.log("MIN_VALUE:", Number.MIN_VALUE);
console.log("MAX_SAFE_INTEGER:", Number.MAX_SAFE_INTEGER);
console.log("MIN_SAFE_INTEGER:", Number.MIN_SAFE_INTEGER);

// Problema de precisión con enteros grandes
let grandeSeguro: number = 9007199254740991;     // MAX_SAFE_INTEGER
let grandeInseguro: number = 9007199254740992;   // Pierde precisión

console.log("\n--- Problema de Precisión ---");
console.log("MAX_SAFE_INTEGER:", grandeSeguro);
console.log("MAX_SAFE_INTEGER + 1:", grandeInseguro);
console.log("¿Son iguales?:", grandeSeguro === grandeInseguro); // ¡Cuidado!


// ─────────────────────────────────────────────────────────────────────────────
// OPERACIONES MATEMÁTICAS
// ─────────────────────────────────────────────────────────────────────────────

let x: number = 10;
let y: number = 3;

console.log("\n=== OPERACIONES BÁSICAS ===");
console.log(`${x} + ${y} =`, x + y);     // Suma
console.log(`${x} - ${y} =`, x - y);     // Resta
console.log(`${x} * ${y} =`, x * y);     // Multiplicación
console.log(`${x} / ${y} =`, x / y);     // División
console.log(`${x} % ${y} =`, x % y);     // Módulo (resto)
console.log(`${x} ** ${y} =`, x ** y);   // Potencia


// ─────────────────────────────────────────────────────────────────────────────
// OBJETO MATH
// ─────────────────────────────────────────────────────────────────────────────

console.log("\n=== OBJETO MATH ===");

// Constantes
console.log("Math.PI:", Math.PI);
console.log("Math.E:", Math.E);

// Redondeo
console.log("Math.round(4.5):", Math.round(4.5));    // 5
console.log("Math.floor(4.7):", Math.floor(4.7));    // 4 (hacia abajo)
console.log("Math.ceil(4.2):", Math.ceil(4.2));      // 5 (hacia arriba)
console.log("Math.trunc(4.7):", Math.trunc(4.7));    // 4 (quita decimales)

// Valor absoluto
console.log("Math.abs(-5):", Math.abs(-5));          // 5

// Potencia y raíz
console.log("Math.pow(2, 10):", Math.pow(2, 10));    // 1024
console.log("Math.sqrt(16):", Math.sqrt(16));        // 4
console.log("Math.cbrt(27):", Math.cbrt(27));        // 3 (raíz cúbica)

// Mínimo y máximo
console.log("Math.min(1, 5, 3):", Math.min(1, 5, 3)); // 1
console.log("Math.max(1, 5, 3):", Math.max(1, 5, 3)); // 5

// Aleatorio
console.log("Math.random():", Math.random());         // 0 a 1

// Número aleatorio entre min y max
function randomEntre(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log("Aleatorio entre 1 y 100:", randomEntre(1, 100));


// ─────────────────────────────────────────────────────────────────────────────
// CONVERSIÓN DE STRINGS A NÚMEROS
// ─────────────────────────────────────────────────────────────────────────────

console.log("\n=== CONVERSIÓN DE STRINGS ===");

let strNumero: string = "42";
let strDecimal: string = "3.14";
let strMixto: string = "100px";

// parseInt - convierte a entero
console.log("parseInt('42'):", parseInt(strNumero));
console.log("parseInt('3.14'):", parseInt(strDecimal));      // 3
console.log("parseInt('100px'):", parseInt(strMixto));       // 100

// parseFloat - convierte a decimal
console.log("parseFloat('3.14'):", parseFloat(strDecimal));

// Number() - conversión estricta
console.log("Number('42'):", Number(strNumero));
console.log("Number('100px'):", Number(strMixto));           // NaN

// Operador + unario
console.log("+'42':", +strNumero);


// ─────────────────────────────────────────────────────────────────────────────
// FORMATEO DE NÚMEROS
// ─────────────────────────────────────────────────────────────────────────────

let precio: number = 1234.5678;

console.log("\n=== FORMATEO DE NÚMEROS ===");
console.log("toFixed(2):", precio.toFixed(2));           // "1234.57"
console.log("toPrecision(4):", precio.toPrecision(4));   // "1235"
console.log("toExponential(2):", precio.toExponential(2)); // "1.23e+3"

// Formateo con locales
console.log("toLocaleString('es-AR'):", precio.toLocaleString('es-AR'));
console.log("toLocaleString('en-US'):", precio.toLocaleString('en-US'));


console.log("\n✅ Ejemplos de Number completados");
