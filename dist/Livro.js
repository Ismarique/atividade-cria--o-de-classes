class Livro {
    titulo;
    autor;
    paginas;
    constructor(_titulo, _autor, _paginas) {
        this.titulo = _titulo;
        this.autor = _autor;
        this.paginas = _paginas;
    }
    ler(paginas) {
        console.log(`o livro ${this.titulo} está sendo lido.`);
    }
    exibirDetalhes() {
        console.log(`o livro ${this.titulo} do autor ${this.autor} tem ${this.paginas} paginas.`);
    }
}
export default Livro;
//# sourceMappingURL=Livro.js.map