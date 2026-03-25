"use strict";
/**
 * ═══════════════════════════════════════════════════════════════════════════════
 *                              BOOLEAN (Booleanos)
 * ═══════════════════════════════════════════════════════════════════════════════
 *
 * El tipo `boolean` representa valores lógicos: true o false.
 * Ver README.md para la teoría completa.
 */
Object.defineProperty(exports, "__esModule", { value: true });
// ─────────────────────────────────────────────────────────────────────────────
// DECLARACIÓN BÁSICA
// ─────────────────────────────────────────────────────────────────────────────
let esActivo = true;
let estaCompletado = false;
let tienePremium = true;
console.log("=== DECLARACIÓN BÁSICA ===");
console.log("esActivo:", esActivo);
console.log("estaCompletado:", estaCompletado);
console.log("tienePremium:", tienePremium);
// ─────────────────────────────────────────────────────────────────────────────
// OPERADORES DE COMPARACIÓN
// ─────────────────────────────────────────────────────────────────────────────
let edad = 25;
let limite = 18;
// Comparaciones numéricas
let esMayorDeEdad = edad >= limite;
let esExactamente18 = edad === 18;
let esMenor = edad < limite;
console.log("\n=== OPERADORES DE COMPARACIÓN ===");
console.log(`edad (${edad}) >= limite (${limite}):`, esMayorDeEdad);
console.log(`edad (${edad}) === 18:`, esExactamente18);
console.log(`edad (${edad}) < limite (${limite}):`, esMenor);
// Igualdad estricta vs no estricta
let numero = 5;
let texto = "5";
console.log("\n--- Igualdad Estricta vs No Estricta ---");
console.log("5 == '5' (no estricta):", numero == texto); // true
console.log("5 === '5' (estricta):", numero === texto); // false
console.log("5 !== '5' (desigualdad estricta):", numero !== texto); // true
// ─────────────────────────────────────────────────────────────────────────────
// OPERADORES LÓGICOS
// ─────────────────────────────────────────────────────────────────────────────
let tieneUsuario = true;
let esAdmin = false;
let tienePermiso = true;
console.log("\n=== OPERADORES LÓGICOS ===");
// AND (&&) - Ambos deben ser true
let puedeEditar = tieneUsuario && tienePermiso;
console.log(`tieneUsuario (${tieneUsuario}) && tienePermiso (${tienePermiso}):`, puedeEditar);
let accesoTotal = tieneUsuario && esAdmin;
console.log(`tieneUsuario (${tieneUsuario}) && esAdmin (${esAdmin}):`, accesoTotal);
// OR (||) - Al menos uno debe ser true
let algunAcceso = esAdmin || tienePermiso;
console.log(`esAdmin (${esAdmin}) || tienePermiso (${tienePermiso}):`, algunAcceso);
// NOT (!) - Invierte el valor
let noEsAdmin = !esAdmin;
console.log(`!esAdmin (${esAdmin}):`, noEsAdmin);
// Doble negación (!!) - Convierte a boolean
console.log("!!0:", !!0); // false
console.log("!!1:", !!1); // true
console.log("!!'':", !!''); // false
console.log("!!'texto':", !!'texto'); // true
// ─────────────────────────────────────────────────────────────────────────────
// COMBINACIÓN DE OPERADORES
// ─────────────────────────────────────────────────────────────────────────────
let usuarioActivo = true;
let suscripcionValida = true;
let bloqueado = false;
// Expresiones complejas
let puedeAcceder = (usuarioActivo && suscripcionValida) && !bloqueado;
console.log("\n=== EXPRESIONES COMPLEJAS ===");
console.log("(usuarioActivo && suscripcionValida) && !bloqueado:", puedeAcceder);
// Precedencia: NOT > AND > OR
let resultado1 = true || false && false; // true (AND se evalúa primero)
let resultado2 = (true || false) && false; // false
console.log("true || false && false:", resultado1);
console.log("(true || false) && false:", resultado2);
// ─────────────────────────────────────────────────────────────────────────────
// OPERADOR TERNARIO
// ─────────────────────────────────────────────────────────────────────────────
let puntos = 85;
let aprobado = puntos >= 60;
// Sintaxis: condición ? valorSiTrue : valorSiFalse
let estado = aprobado ? "Aprobado" : "Reprobado";
let clase = puntos >= 90 ? "A" : puntos >= 80 ? "B" : puntos >= 70 ? "C" : "D";
console.log("\n=== OPERADOR TERNARIO ===");
console.log(`Puntos: ${puntos}`);
console.log("Estado:", estado);
console.log("Clase:", clase);
// ─────────────────────────────────────────────────────────────────────────────
// USO EN ESTRUCTURAS DE CONTROL
// ─────────────────────────────────────────────────────────────────────────────
console.log("\n=== ESTRUCTURAS DE CONTROL ===");
// If / else
let temperatura = 28;
let mensaje;
if (temperatura > 30) {
    mensaje = "Hace mucho calor";
}
else if (temperatura > 20) {
    mensaje = "Clima agradable";
}
else {
    mensaje = "Hace frío";
}
console.log(`Temperatura ${temperatura}°C: ${mensaje}`);
// While
let contador = 0;
let suma = 0;
while (contador < 5) {
    suma += contador;
    contador++;
}
console.log("Suma de 0 a 4:", suma);
// ─────────────────────────────────────────────────────────────────────────────
// VALORES TRUTHY Y FALSY
// ─────────────────────────────────────────────────────────────────────────────
/**
 * Valores FALSY (se evalúan como false):
 * - false
 * - 0, -0
 * - "" (string vacío)
 * - null
 * - undefined
 * - NaN
 *
 * Todo lo demás es TRUTHY (se evalúa como true)
 */
console.log("\n=== VALORES TRUTHY Y FALSY ===");
console.log("--- Falsy ---");
console.log("Boolean(false):", Boolean(false));
console.log("Boolean(0):", Boolean(0));
console.log("Boolean(''):", Boolean(''));
console.log("Boolean(null):", Boolean(null));
console.log("Boolean(undefined):", Boolean(undefined));
console.log("Boolean(NaN):", Boolean(NaN));
console.log("\n--- Truthy ---");
console.log("Boolean(true):", Boolean(true));
console.log("Boolean(1):", Boolean(1));
console.log("Boolean('texto'):", Boolean('texto'));
console.log("Boolean([]):", Boolean([])); // Array vacío es truthy!
console.log("Boolean({}):", Boolean({})); // Objeto vacío es truthy!
console.log("Boolean(-1):", Boolean(-1));
// ─────────────────────────────────────────────────────────────────────────────
// CORTOCIRCUITO (Short-Circuit Evaluation)
// ─────────────────────────────────────────────────────────────────────────────
console.log("\n=== CORTOCIRCUITO ===");
// AND (&&) - retorna el primer valor falsy o el último valor
let nombreUsuario = "Juan";
let saludo1 = nombreUsuario && `Hola, ${nombreUsuario}`;
console.log("nombreUsuario && saludo:", saludo1);
let nombreVacio = "";
let saludo2 = nombreVacio && `Hola, ${nombreVacio}`;
console.log("'' && saludo:", saludo2); // "" (primer falsy)
// OR (||) - retorna el primer valor truthy o el último valor
let nombrePorDefecto = nombreVacio || "Invitado";
console.log("'' || 'Invitado':", nombrePorDefecto);
function puedeRealizarAccion(usuario, accion) {
    // Primero verificar si el usuario está activo
    if (!usuario.estaActivo) {
        return false;
    }
    // Los admins pueden hacer todo
    if (usuario.esAdmin) {
        return true;
    }
    // Verificar permiso específico
    return usuario.permisos[accion];
}
const usuario1 = {
    nombre: "Ana",
    esAdmin: false,
    estaActivo: true,
    permisos: { leer: true, escribir: true, eliminar: false }
};
const usuario2 = {
    nombre: "Carlos",
    esAdmin: true,
    estaActivo: true,
    permisos: { leer: false, escribir: false, eliminar: false }
};
console.log("\n=== EJEMPLO PRÁCTICO ===");
console.log(`${usuario1.nombre} puede leer:`, puedeRealizarAccion(usuario1, 'leer'));
console.log(`${usuario1.nombre} puede eliminar:`, puedeRealizarAccion(usuario1, 'eliminar'));
console.log(`${usuario2.nombre} puede eliminar:`, puedeRealizarAccion(usuario2, 'eliminar'));
console.log("\n✅ Ejemplos de Boolean completados");
//# sourceMappingURL=03-boolean.js.map