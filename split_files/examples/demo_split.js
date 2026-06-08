/*
 * ============================================================================
 * @file        demo_split.js
 * @description Demostración del método String.split()
 * Ejemplifica la conversión de cadenas de texto a arreglos (arrays),
 * evaluando separadores simples, el uso de límites y limpieza con RegEx.
 * @author      Ana Cristina Bonilla Martínez & Andrea Marcela Cáceres Avitia
 * @date        08 de junio de 2026
 * @context     Academia Frontend | Softtek
 * ============================================================================
 */

// Ejemplo 1: Separadores simples
const mensaje = "Bienvenidos a la Academia Frontend";
// Separar por espacios (crea un arreglo de palabras)
console.log(mensaje.split(" "));

const palabra = "Softtek";
// Separar por string vacío (separa carácter por carácter)
console.log(palabra.split(""));

// Ejemplo 2: Uso del límite de elementos (Segundo parámetro)
const logServidor = "ERROR:404:Usuario_No_Encontrado:Timeout_de_Red";
// Cortar por ":" pero conservar SOLO los primeros 2 elementos
console.log(logServidor.split(":", 2));

// Ejemplo 3: Limpieza avanzada con Expresiones Regulares (RegEx)
const skillsSucios = "Java  , Spring Boot ,  Meta Quest, React";
// Cortar por la coma, destruyendo automáticamente los espacios sobrantes
console.log(skillsSucios.split(/\s*,\s*/));