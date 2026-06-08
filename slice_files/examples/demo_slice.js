/*
 * ============================================================================
 * @file        demo_slice.js
 * @description Demostración del método String.slice()
 * Ejemplifica la extracción segura de subcadenas evaluando el
 * comportamiento con índices positivos y posiciones negativas.
 * @author      Ana Cristina Bonilla Martínez & Andrea Marcela Cáceres Avitia
 * @date        08 de junio de 2026
 * @context     Academia Frontend | Softtek
 * ============================================================================
 */

// Ejemplo 1
const str1 = "Softtek";
// Índices positivos
console.log(str1.slice(0, 4));

// Índices negativos (desde el final)
console.log(str1.slice(-2));

// Ejemplo 2
const str2 = "Women in Dev";
// Índices positivos
console.log(str2.slice(0, 7));

// Índices negativos (desde el final)
console.log(str2.slice(-8));