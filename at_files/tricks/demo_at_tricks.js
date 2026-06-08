/*
 * ============================================================================
 * @file        demo_at_tricks.js
 * @description Trucos y curiosidades del método at()
 * @author      Ana Cristina Bonilla Martínez & Andrea Marcela Cáceres Avitia
 * @date        08 de junio de 2026
 * @context     Academia Frontend | Softtek
 * ============================================================================
 */
const texto = "JAVASCRIPT";

console.log("==== CURIOSIDAD 1 =====");
// ¿Qué pasa con los booleanos? JavaScript los convierte a números
console.log(texto.at(true));  // Devuelve: "A" (true = Índice 1)
console.log(texto.at(false)); // Devuelve: "J" (false = Índice 0)

console.log("==== CURIOSIDAD 2 =====");
// Valores nulos, indefinidos o vacíos asumen la posición 0 por defecto
console.log(texto.at(null));      // "J"
console.log(texto.at());          // "J"
console.log(texto.at(undefined)); // "J"
console.log(texto.at([]));        // "J"

console.log("==== CURIOSIDAD 3 =====");
// Números decimales: at() aplica un "floor" implícito (trunca el decimal)
console.log(texto.at(2.999));     // Devuelve: "V" (Lee la posición 2)