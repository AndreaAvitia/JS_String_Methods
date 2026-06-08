/*
 * ============================================================================
 * @file        demo_reverse.js
 * @description Demostración del método reverse() y el "truco del impostor"
 * @author      Ana Cristina Bonilla Martínez & Andrea Marcela Cáceres Avitia
 * @date        08 de junio de 2026
 * @context     Academia Frontend | Softtek
 * ============================================================================
 */

// Ejemplo 1: En un Array (Comportamiento nativo)
const numbers = [3, 2, 1];
const invertedNumbers = numbers.reverse();
console.log("Array invertido:", invertedNumbers); // [1, 2, 3]
// ¡CUIDADO! Como muta el original, numbers también es ahora [1, 2, 3]

// Ejemplo 2: El truco para Strings
// .reverse() NO existe para los "Trenes de Texto" (Strings inmutables)
let trenNormal = "hola";

// 1. Desarmar (.split)
// 2. Voltear (.reverse)
// 3. Reunir (.join)
let trenAlReves = trenNormal.split('').reverse().join('');
console.log("String invertido:", trenAlReves); // "aloh"