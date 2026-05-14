let usuario = prompt("Ingrese su nombre de usuario:");
let contraseña = prompt("Ingrese su contraseña:");

if (usuario === "admin" && contraseña === "aire1234") {
    console.log("Bienvenido");
} 
else {
    console.log(" Credenciales incorrectas");
}