/*
 * ============================================================================
 * @file        demo_replace.js
 * @description Demostración del método String.replace()
 * Ejemplifica el reemplazo de cadenas simples y el uso de RegEx.
 * @author      Ana Cristina Bonilla Martínez & Andrea Marcela Cáceres Avitia
 * @date        08 de junio de 2026
 * @context     Academia Frontend | Softtek
 * ============================================================================
 */

// Ejemplo 1: SIN RegEx (Comportamiento "flojo", solo cambia la primera)
let mounstro = "chupacabras";
console.log(mounstro.replace("a", "o")); 
// Salida: "chupocabras" (¡Falló! Quedan muchas 'a')

// Ejemplo 2: CON RegEx y bandera global 'g' (¡Atrapa a todas!)
console.log(mounstro.replace(/a/g, "o")); 
// Salida: "chupocobros" (¡Éxito total!)

// Ejemplo 3: Ignorar mayúsculas y minúsculas con bandera 'i'
let grito = "¡Corran, un dInOsAuRio se escapó!";
console.log(grito.replace(/dinosaurio/i, "pollito"));
// Salida: "¡Corran, un pollito se escapó!"

// Ejemplo 4: Combinación de global e insensitive (gi)
let cancion = "Baby SHARK, doo doo, baby shark, BABY Shark";
let nuevaCancion = cancion.replace(/baby shark/gi, "perrito");
console.log(nuevaCancion);
// Salida: "perrito, doo doo, perrito, perrito"