/**
 * BIGINT en TypeScript
 * Enteros de precisión arbitraria.
 * Ver README.md para la teoría completa.
 */

// === CREACIÓN DE BIGINT ===
let conSufijo: bigint = 9007199254740991n;
let conConstructor: bigint = BigInt(9007199254740991);
let muyGrande: bigint = 123456789012345678901234567890n;

console.log("=== CREACIÓN DE BIGINT ===");
console.log("Con sufijo n:", conSufijo);
console.log("Con BigInt():", conConstructor);
console.log("Número muy grande:", muyGrande);

// === LÍMITES DE NUMBER vs BIGINT ===
console.log("\n=== LÍMITES ===");
console.log("Number.MAX_SAFE_INTEGER:", Number.MAX_SAFE_INTEGER);

// Number pierde precisión con números grandes
let numGrande: number = 9007199254740992;
let numGrandeMas1: number = 9007199254740993;
console.log("Number grande == grande+1:", numGrande === numGrandeMas1); // true! (pérdida de precisión)

// BigInt mantiene la precisión
let bigGrande: bigint = 9007199254740992n;
let bigGrandeMas1: bigint = 9007199254740993n;
console.log("BigInt grande == grande+1:", bigGrande === bigGrandeMas1); // false (correcto!)

// === OPERACIONES ===
let a: bigint = 10n;
let b: bigint = 3n;

console.log("\n=== OPERACIONES ===");
console.log("10n + 3n =", a + b);
console.log("10n - 3n =", a - b);
console.log("10n * 3n =", a * b);
console.log("10n / 3n =", a / b);  // 3n (división entera)
console.log("10n % 3n =", a % b);  // 1n (módulo)
console.log("10n ** 3n =", a ** b); // 1000n (potencia)

// === NO SE PUEDE MEZCLAR CON NUMBER ===
// let suma = 10n + 5;  // ERROR!

// Hay que convertir explícitamente
let num: number = 5;
let resultado: bigint = a + BigInt(num);
console.log("\n10n + BigInt(5) =", resultado);

// === COMPARACIONES ===
console.log("\n=== COMPARACIONES ===");
console.log("10n > 5n:", 10n > 5n);     // true
console.log("10n === 10:", 10n === (10 as any)); // false (tipos diferentes)
console.log("10n == 10:", 10n == (10 as any));   // true (coerción)

// === CONVERSIONES ===
console.log("\n=== CONVERSIONES ===");
let bigNum: bigint = 42n;
console.log("Number(42n):", Number(bigNum));
console.log("String(42n):", String(bigNum));
console.log("42n.toString():", bigNum.toString());

// === CASOS DE USO ===
console.log("\n=== CASOS DE USO ===");

// IDs muy grandes (ej: Twitter, Discord)
let tweetId: bigint = 1234567890123456789n;
console.log("Tweet ID:", tweetId);

// Timestamps de alta precisión (nanosegundos)
let timestampNano: bigint = 1706900000000000000n;
console.log("Timestamp nano:", timestampNano);

// Cálculos criptográficos
let claveGrande: bigint = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFn;
console.log("Clave criptográfica:", claveGrande);

console.log("\n✅ Ejemplos de BigInt completados");
