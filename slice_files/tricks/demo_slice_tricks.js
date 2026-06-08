/*
 * ============================================================================
 * @file        demo_slice_tricks.js
 * @description Trucos y trampas del método slice()
 * @author      Ana Cristina Bonilla Martínez & Andrea Marcela Cáceres Avitia
 * @date        08 de junio de 2026
 * @context     Academia Frontend | Softtek
 * ============================================================================
 */
console.log("==== CURIOSIDAD 1 =====");
const inventario = [{ item: "casco VR" }, { item: "controles" }];
console.log("Original:", inventario[0].item); 

// Hacemos una copia "segura"
const copiaInventario = inventario.slice();

// Modificamos un objeto DENTRO de la copia...
copiaInventario[0].item = "gafas AR";

console.log("Original:", inventario[0].item); 


console.log("==== CURIOSIDAD 2 =====");
// Si sólo damos el inicio, JavaScript asume que queremos todo hasta el final.
const lenguaje = "JavaScript";
console.log(lenguaje.slice(4)); 


console.log("==== CURIOSIDAD 3 =====");
const framework = "React";
// 'React' tiene longitud 5. ¿Qué pasa si empieza en el índice 20?
console.log(framework.slice(20, 30)); 


console.log("==== CURIOSIDAD 4 =====");
const empresa = "Softtek";
// Con slice(): Si start > end
console.log("Con slice:", empresa.slice(5, 2)); 