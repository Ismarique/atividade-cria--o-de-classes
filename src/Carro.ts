class Carro{
    private modelo: string;
    private cor: string;
    private ano: number;

    constructor(
        _modelo: string,
        _cor: string,
        _ano: number
    ){
        this.modelo = _modelo
        this.cor = _cor
        this.ano = _ano
    }
    public acelerar(velocidade: number): void{
        console.log(`o modelo ${this.modelo} está acelerando a ${velocidade} km/h`);
    }

    public ligar(): boolean {
        const numeroAleatorio = Math.random();
        if ( numeroAleatorio < 0.5){
            return true;
        }else{
            return false;
        }
    }
} 

   export default  Carro;
