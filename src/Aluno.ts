class Aluno {
    private nome: string;
    private matricula: number;
    private curso: string;
    
    //metodo construtor
    constructor(
        _nome: string,
        _matricula: number,
        _curso: string
    ){
        this.nome = _nome
        this.matricula = _matricula
        this.curso = _curso
    }

    public estudar(materia: string): void{
        console.log(`o aluno ${this.nome} esta estudando a ${materia}.`)
    }
    
    public entregarAtividade():void {
        console.log(`o aluno ${this.nome} entregou a atividade`)
    }


}
export default Aluno;