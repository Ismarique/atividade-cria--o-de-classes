class Aluno {
    nome;
    matricula;
    curso;
    //metodo construtor
    constructor(_nome, _matricula, _curso) {
        this.nome = _nome;
        this.matricula = _matricula;
        this.curso = _curso;
    }
    estudar(materia) {
        console.log(`o aluno ${this.nome} esta estudando a ${materia}.`);
    }
    entregarAtividade() {
        console.log(`o aluno ${this.nome} entregou a atividade`);
    }
}
export default Aluno;
//# sourceMappingURL=Aluno.js.map