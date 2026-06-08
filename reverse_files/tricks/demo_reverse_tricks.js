/*
 * ============================================================================
 * @file        demo_reverse_tricks.js
 * @description Curiosidades al invertir strings
 * @author      Ana Cristina Bonilla Martínez & Andrea Marcela Cáceres Avitia
 * @date        08 de junio de 2026
 * @context     Academia Frontend | Softtek
 * ============================================================================
 */

console.log("==== CURIOSIDAD 1 =====");
const texto1 = "😁🚀";

const invertido1 = texto1.split("").reverse().join("");

console.log(invertido1); // "" (¡Roto por los caracteres de 32 bits!)


console.log("==== CURIOSIDAD 2 =====");
const texto2 = "😁🚀";

const invertido2 = Array.from(texto2).reverse().join("");

console.log(invertido2); // "🚀😁" (Intacto usando Array.from)


console.log("==== CURIOSIDAD 3 =====");
const frase = "hola mundo";

const letras = frase.split("").reverse().join("");
const palabras = frase.split(" ").reverse().join(" ");

console.log(letras); // "odnum aloh"
console.log(palabras); // "mundo hola"