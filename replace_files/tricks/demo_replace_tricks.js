/*
 * ============================================================================
 * @file        demo_replace_tricks.js
 * @description Trucos y curiosidades del método replace()
 * @author      Ana Cristina Bonilla Martínez & Andrea Marcela Cáceres Avitia
 * @date        08 de junio de 2026
 * @context     Academia Frontend | Softtek
 * ============================================================================
 */

console.log("==== CURIOSIDAD 1 =====");
// Pasarle la palabra clave "undefined" (sin comillas) a la búsqueda
let texto = "Este juguete está undefined hoy.";
let resultado = texto.replace(undefined, "roto");
console.log(resultado); 
// Salida: "Este juguete está roto hoy."

console.log("==== CURIOSIDAD 2 =====");
// Uso de $& para insertar la coincidencia exacta en el reemplazo
let etiqueta = "El precio es 100";
console.log(etiqueta.replace("precio", "Súper $&")); 
// Salida: "El Súper precio es 100"

console.log("==== CURIOSIDAD 3 =====");
// Escapar el símbolo de dólar usando $$
console.log(etiqueta.replace("precio", "$$")); 
// Salida: "El $ es 100"

console.log("==== CURIOSIDAD 4 =====");
// ¡Magia! Pasar una función como segundo parámetro para reemplazos dinámicos
const fraseInventario = "Tengo 5 manzanas y 10 peras.";
const regexNumeros = /\d+/g; 

function duplicarCantidad(strNumero) {
    const valorNumerico = Number(strNumero);
    return valorNumerico * 2;
}

const inventarioActualizado = fraseInventario.replace(regexNumeros, duplicarCantidad);
console.log(inventarioActualizado); 
// Salida: "Tengo 10 manzanas y 20 peras."