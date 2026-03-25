/**
 * ═══════════════════════════════════════════════════════════════════════════════
 *                              BOOLEAN (Booleanos)
 * ═══════════════════════════════════════════════════════════════════════════════
 * 
 * El tipo `boolean` representa valores lógicos: true o false.
 * Ver README.md para la teoría completa.
 */

// ─────────────────────────────────────────────────────────────────────────────
// DECLARACIÓN BÁSICA
// ─────────────────────────────────────────────────────────────────────────────

let esActivo: boolean = true;
let estaCompletado: boolean = false;
let tienePremium: boolean = true;

console.log("=== DECLARACIÓN BÁSICA ===");
console.log("esActivo:", esActivo);
console.log("estaCompletado:", estaCompletado);
console.log("tienePremium:", tienePremium);


// ─────────────────────────────────────────────────────────────────────────────
// OPERADORES DE COMPARACIÓN
// ─────────────────────────────────────────────────────────────────────────────

let edad: number = 25;
let limite: number = 18;

// Comparaciones numéricas
let esMayorDeEdad: boolean = edad >= limite;
let esExactamente18: boolean = edad === 18;
let esMenor: boolean = edad < limite;

console.log("\n=== OPERADORES DE COMPARACIÓN ===");
console.log(`edad (${edad}) >= limite (${limite}):`, esMayorDeEdad);
console.log(`edad (${edad}) === 18:`, esExactamente18);
console.log(`edad (${edad}) < limite (${limite}):`, esMenor);

// Igualdad estricta vs no estricta
let numero: number = 5;
let texto: string = "5";

console.log("\n--- Igualdad Estricta vs No Estricta ---");
console.log("5 == '5' (no estricta):", numero == (texto as any));   // true
console.log("5 === '5' (estricta):", numero === (texto as any));    // false
console.log("5 !== '5' (desigualdad estricta):", numero !== (texto as any)); // true


// ─────────────────────────────────────────────────────────────────────────────
// OPERADORES LÓGICOS
// ─────────────────────────────────────────────────────────────────────────────

let tieneUsuario: boolean = true;
let esAdmin: boolean = false;
let tienePermiso: boolean = true;

console.log("\n=== OPERADORES LÓGICOS ===");

// AND (&&) - Ambos deben ser true
let puedeEditar: boolean = tieneUsuario && tienePermiso;
console.log(`tieneUsuario (${tieneUsuario}) && tienePermiso (${tienePermiso}):`, puedeEditar);

let accesoTotal: boolean = tieneUsuario && esAdmin;
console.log(`tieneUsuario (${tieneUsuario}) && esAdmin (${esAdmin}):`, accesoTotal);

// OR (||) - Al menos uno debe ser true
let algunAcceso: boolean = esAdmin || tienePermiso;
console.log(`esAdmin (${esAdmin}) || tienePermiso (${tienePermiso}):`, algunAcceso);

// NOT (!) - Invierte el valor
let noEsAdmin: boolean = !esAdmin;
console.log(`!esAdmin (${esAdmin}):`, noEsAdmin);

// Doble negación (!!) - Convierte a boolean
console.log("!!0:", !!0);           // false
console.log("!!1:", !!1);           // true
console.log("!!'':", !!'');         // false
console.log("!!'texto':", !!'texto'); // true


// ─────────────────────────────────────────────────────────────────────────────
// COMBINACIÓN DE OPERADORES
// ─────────────────────────────────────────────────────────────────────────────

let usuarioActivo: boolean = true;
let suscripcionValida: boolean = true;
let bloqueado: boolean = false;

// Expresiones complejas
let puedeAcceder: boolean = (usuarioActivo && suscripcionValida) && !bloqueado;

console.log("\n=== EXPRESIONES COMPLEJAS ===");
console.log("(usuarioActivo && suscripcionValida) && !bloqueado:", puedeAcceder);

// Precedencia: NOT > AND > OR
let resultado1: boolean = true || false && false;  // true (AND se evalúa primero)
let resultado2: boolean = (true || false) && false; // false

console.log("true || false && false:", resultado1);
console.log("(true || false) && false:", resultado2);


// ─────────────────────────────────────────────────────────────────────────────
// OPERADOR TERNARIO
// ─────────────────────────────────────────────────────────────────────────────

let puntos: number = 85;
let aprobado: boolean = puntos >= 60;

// Sintaxis: condición ? valorSiTrue : valorSiFalse
let estado: string = aprobado ? "Aprobado" : "Reprobado";
let clase: string = puntos >= 90 ? "A" : puntos >= 80 ? "B" : puntos >= 70 ? "C" : "D";

console.log("\n=== OPERADOR TERNARIO ===");
console.log(`Puntos: ${puntos}`);
console.log("Estado:", estado);
console.log("Clase:", clase);


// ─────────────────────────────────────────────────────────────────────────────
// USO EN ESTRUCTURAS DE CONTROL
// ─────────────────────────────────────────────────────────────────────────────

console.log("\n=== ESTRUCTURAS DE CONTROL ===");

// If / else
let temperatura: number = 28;
let mensaje: string;

if (temperatura > 30) {
    mensaje = "Hace mucho calor";
} else if (temperatura > 20) {
    mensaje = "Clima agradable";
} else {
    mensaje = "Hace frío";
}
console.log(`Temperatura ${temperatura}°C: ${mensaje}`);

// While
let contador: number = 0;
let suma: number = 0;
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
console.log("Boolean([]):", Boolean([]));       // Array vacío es truthy!
console.log("Boolean({}):", Boolean({}));       // Objeto vacío es truthy!
console.log("Boolean(-1):", Boolean(-1));


// ─────────────────────────────────────────────────────────────────────────────
// CORTOCIRCUITO (Short-Circuit Evaluation)
// ─────────────────────────────────────────────────────────────────────────────

console.log("\n=== CORTOCIRCUITO ===");

// AND (&&) - retorna el primer valor falsy o el último valor
let nombreUsuario: string = "Juan";
let saludo1 = nombreUsuario && `Hola, ${nombreUsuario}`;
console.log("nombreUsuario && saludo:", saludo1);

let nombreVacio: string = "";
let saludo2 = nombreVacio && `Hola, ${nombreVacio}`;
console.log("'' && saludo:", saludo2); // "" (primer falsy)

// OR (||) - retorna el primer valor truthy o el último valor
let nombrePorDefecto = nombreVacio || "Invitado";
console.log("'' || 'Invitado':", nombrePorDefecto);


// ─────────────────────────────────────────────────────────────────────────────
// EJEMPLO PRÁCTICO: Sistema de Permisos
// ─────────────────────────────────────────────────────────────────────────────

interface Usuario {
    nombre: string;
    esAdmin: boolean;
    estaActivo: boolean;
    permisos: {
        leer: boolean;
        escribir: boolean;
        eliminar: boolean;
    };
}

function puedeRealizarAccion(usuario: Usuario, accion: 'leer' | 'escribir' | 'eliminar'): boolean {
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

const usuario1: Usuario = {
    nombre: "Ana",
    esAdmin: false,
    estaActivo: true,
    permisos: { leer: true, escribir: true, eliminar: false }
};

const usuario2: Usuario = {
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
