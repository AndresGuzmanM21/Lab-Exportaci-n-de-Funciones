class Usuario {
    constructor(nombre, email, esVip) {
        this.nombre = nombre;
        this.email = email;
        this.esVip = esVip;
    }

    saludo() {
        return `Hola ${this.nombre}, gracias por tu compra.`;
    }
}

module.exports = Usuario;