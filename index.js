const Producto = require("./producto");
const Usuario = require("./usuario");
const Carrito = require("./carrito");

const { esEmailValido } = require("./utilidades");

// Usuario
const usuario = new Usuario(
    "Andres Guzman",
    "wandresguzman@hotmail.com",
);

// Validar email
console.log("¿Email válido?", esEmailValido(usuario.email));

// Productos
const producto1 = new Producto(
    "Portátil",
    2500000,
    "Tecnología",
    5
);

const producto2 = new Producto(
    "Mouse Gamer",
    120000,
    "Accesorios",
    2
);

const producto3 = new Producto(
    "Teclado Mecánico",
    300000,
    "Accesorios",
    1
);

// Carrito
const carrito = new Carrito(usuario);

// Agregar productos
console.log(carrito.agregar(producto1, 2));
console.log(carrito.agregar(producto2, 1));

// Compra que excede stock
console.log(carrito.agregar(producto3, 5));

// Recibo final
console.log("\n==================");
console.log(carrito.recibo());
console.log("==================");