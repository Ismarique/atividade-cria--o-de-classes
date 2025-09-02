class Carro {
    modelo;
    cor;
    ano;
    constructor(_modelo, _cor, _ano) {
        this.modelo = _modelo;
        this.cor = _cor;
        this.ano = _ano;
    }
    acelerar(velocidade) {
        console.log(`o modelo ${this.modelo} está acelerando a ${velocidade} km/h`);
    }
    ligar() {
        const numeroAleatorio = Math.random();
        if (numeroAleatorio < 0.5) {
            return true;
        }
        else {
            return false;
        }
    }
}
export default Carro;
//# sourceMappingURL=Carro.js.map