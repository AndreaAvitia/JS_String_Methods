/*
 * ============================================================================
 * @file        demo_at.js
 * @description Demostración del método String.at() y Array.at()
 * Ejemplifica el acceso a elementos usando índices positivos y negativos.
 * @author      Ana Cristina Bonilla Martínez & Andrea Marcela Cáceres Avitia
 * @date        08 de junio de 2026
 * @context     Academia Frontend | Softtek
 * ============================================================================
 */

// Ejemplo 1: Uso en Arreglos
const words = ['midu', 'conf', 'is', 'coming'];
console.log(words.at(0));  // Salida: 'midu'
console.log(words.at(-1)); // Salida: 'coming'
console.log(words.at(999)); // Salida: undefined
console.log(words.at(-10)); // Salida: undefined

// Ejemplo 2: Uso en Strings
let str1 = "Welcome to GeeksforGeeks";
console.log(str1.at(3)); // Salida: "c"

let str2 = "GeeksforGeeks";
console.log(str2.at(8)); // Salida: "G"