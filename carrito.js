const {
    formatearPrecio,
    calcularDescuento
} = require("./utilidades");

class Carrito {
    constructor(usuario) {
        this.usuario = usuario;
        this.items = [];
    }

    agregar(producto, cantidad) {
        if (!producto.hayStock(cantidad)) {
            return `No hay suficiente stock para ${producto.nombre}`;
        }

        this.items.push({
            producto,
            cantidad
        });

        return `${producto.nombre} agregado al carrito`;
    }

    subtotal() {
        let suma = 0;

        for (const item of this.items) {
            suma += item.producto.precio * item.cantidad;
        }

        return suma;
    }

    total() {
        const subtotal = this.subtotal();

        if (this.usuario.esVip) {
            return calcularDescuento(subtotal, 10);
        }

        return subtotal;
    }

    recibo() {
        let texto = "";

        texto += this.usuario.saludo() + "\n\n";
        texto += "Productos:\n";

        for (const item of this.items) {
            texto += `- ${item.producto.nombre} x${item.cantidad} = ${formatearPrecio(item.producto.precio * item.cantidad)}\n`;
        }

        texto += `\nTotal: ${formatearPrecio(this.total())}`;

        return texto;
    }
}

module.exports = Carrito;