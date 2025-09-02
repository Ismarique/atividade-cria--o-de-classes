class Livro{
    private titulo: string;
    private autor: string;
    private paginas: number;

    constructor(
        _titulo: string,
        _autor: string,
        _paginas: number
    ){
        this.titulo = _titulo
        this.autor = _autor
        this.paginas = _paginas
    }
    public ler(paginas : number): void{
        console.log(`o livro ${this.titulo} está sendo lido.`);
    }

    public exibirDetalhes(): void{
        console.log(`o livro ${this.titulo} do autor ${this.autor} tem ${this.paginas} paginas.`);
    }
}
export default Livro;