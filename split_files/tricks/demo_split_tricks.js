/*
 * ============================================================================
 * @file        demo_split_tricks.js
 * @description Trucos y trampas del método split()
 * @author      Ana Cristina Bonilla Martínez & Andrea Marcela Cáceres Avitia
 * @date        08 de junio de 2026
 * @context     Academia Frontend | Softtek
 * ============================================================================
 */

console.log("==== CURIOSIDAD 1 =====");
const logServidor = "ERROR:404:Usuario_No_Encontrado:Fallo_de_Red:Timeout";
// Cortar por ":" pero conservar SOLO los primeros 2 elementos
console.log(logServidor.split(":", 2)); 


console.log("==== CURIOSIDAD 2 =====");
const inputVacio = "";
console.log(inputVacio.split(",")); 
// EXCEPCIÓN A LA REGLA: Si el separador TAMBIÉN es un string vacío, sí da []
console.log(inputVacio.split("")); 


console.log("==== CURIOSIDAD 3 =====");
const framework = "Spring Boot lalalalla";
// ¿Qué pasa si no le paso un parámetro?
console.log(framework.split()); 


console.log("==== CURIOSIDAD 4 =====");
const listaCompras = "ManzanasXPerasxUvasXSandía";
// Le decimos que corte por la letra "x", sin importar si es 'X' o 'x'
const comprasLimpias = listaCompras.split(/x/i);
console.log(comprasLimpias);