'use strict'

// Ejercicio Combinar Arrays y evitar la mutación
// Enunciado:
// Tienes dos listas de tareas: pendientes ("Lavar", "Comprar") y urgentes ("Pagar luz").
// Crea una constante todasLasTareas que combine ambos arrays usando spread.
// Añade una tarea nueva ("Dormir") al final de la combinación.
// Imprime la lista final y comprueba que los arrays originales siguen intactos.

const pendientes = ["Lavar", "Comprar"]
const urgentes = ["Pagar luz"]

const todasLasTareas = [...pendientes, ...urgentes, "Dormir"] 

console.log(todasLasTareas)
console.log(pendientes)
console.log(urgentes)

// Ejercicio Limpiando objetos (Excluir propiedades)
// Enunciado:
// Recibes un objeto de una API con datos sensibles: const empleado = { id: 5, pass: "123456", nombre: "Pepe", puesto: "Dev" };.
// Usa desestructuración y rest para separar la pass del resto de los datos.
// Guarda el resto de la información en un objeto llamado datosPublicos.
// Imprime datosPublicos para verificar que la contraseña no está ahí.

const empleado = { id: 5, pass: "123456", nombre: "Pepe", puesto: "Dev" }

const {pass, ...datosPublicos} = empleado

console.log(datosPublicos)