"use strict";
/* Codifique un Ejercicio donde el objeto necesite 5 atributos como: nombre,
apellido, teléfono, correo, codIdentificacion. Solamente el ultimo atributo debe de
tener su modificador como privado. Imprima en pantalla los atributos del objeto sin
utilizar métodos.*/
Object.defineProperty(exports, "__esModule", { value: true });
// class Persona{
//     nombre: string;
//     apellido: string;
//     telefono: string;
//     correo: string;
//     private codIdentificacion: string;
//     constructor(nombre: string, apellido: string, telefono: string, correo: string, codIdentificacion: string){
//         this.nombre = nombre;
//         this.apellido = apellido;
//         this.telefono = telefono;
//         this.correo = correo;
//         this.codIdentificacion = codIdentificacion;
//     }
// }
// let persona1 = new Persona("Juan", "Perez", "5555-1566", "Perezito503@gmail.com", "123456789");
// console.log("Nombre: " + persona1.nombre);
// console.log("Apellido: " + persona1.apellido);
// console.log("Teléfono: " + persona1.telefono);
// console.log("Correo: " + persona1.correo);
// console.log("Código de Identificación: " + persona1.codIdentificacion); no se puede acceder al atributo privado 
/*Codifique un Ejercicio donde se evalué el precio a pagar por un producto, los
atributos pueden ser a su criterio, tomar en cuenta que se debe de manejar un
parámetro descuento que seria un porcentaje, el parámetro se debe de enviar en la
función no debe de inicializarse con el objeto. El método que cree debe de mostrar el
siguiente mensaje:
****Cantidad de producto: cantidad*****
****Precio: $Precio******
****Descuento: $descuento****
****Iva: $iva****
****Total a pagar****** */
// class Producto{
//     nombre: string;
//     precio: number;
//     constructor(nombre: string, precio: number){
//         this.nombre = nombre;
//         this.precio = precio;
//     }
//     calcularPrecioFinal(cantidad: number, descuento: number): void{
//         let precioTotal = this.precio * cantidad;
//         let descuentoAplicado = precioTotal * (descuento / 100);
//         let iva = (precioTotal - descuentoAplicado) * 0.13;
//         let totalPagar = precioTotal - descuentoAplicado + iva;
//         console.log("Cantidad de producto: " + cantidad);
//         console.log("Precio: $" + this.precio);
//         console.log("Descuento: $" + descuentoAplicado);
//         console.log("Iva: $" + iva);
//         console.log("Total a pagar: $" + totalPagar);
//     }
// }
// let producto1 = new Producto("Laptop", 1000); 
// producto1.calcularPrecioFinal(2, 10); // Cantidad de producto: 2
/*Codifique un Ejercicio en el cual se pueda verificar la edad de una persona
utilizando solamente la fecha de nacimiento, y calcular su estado por medio de la
edad, si es 0 a 2 años = bebe , mayor de 2 a 10 es niño/niña, mayor de 10 a 14 = pre
adolescente, mayor de 14 a 17 = adolescente, mayor e igual a 18 a 30= joven, mayor de
30 a 50 = adulto, de 50 en adelante = adulto mayor*/
class Persona {
    constructor(nombre, fechaNacimiento) {
        this.nombre = nombre;
        this.fechaNacimiento = fechaNacimiento;
    }
    verificarEdad() {
        let hoy = new Date();
        let edad = hoy.getFullYear() - this.fechaNacimiento.getFullYear();
        if (edad >= 0 && edad <= 2) {
            console.log(this.nombre + " es un bebé.");
        }
        else if (edad > 2 && edad <= 10) {
            console.log(this.nombre + " es un niño/niña.");
        }
        else if (edad > 10 && edad <= 14) {
            console.log(this.nombre + " es un preadolescente.");
        }
        else if (edad > 14 && edad <= 17) {
            console.log(this.nombre + " es un adolescente.");
        }
        else if (edad >= 18 && edad <= 30) {
            console.log(this.nombre + " es un joven.");
        }
        else if (edad > 30 && edad <= 50) {
            console.log(this.nombre + " es un adulto.");
        }
        else {
            console.log(this.nombre + " es un adulto mayor.");
        }
    }
}
let persona1 = new Persona("Ana", new Date(2000, 5, 15));
persona1.verificarEdad();
//# sourceMappingURL=index.js.map