import Aluno from "./Aluno.js";
import Livro from "./Livro.js";
import Carro from "./Carro.js"; 


let aluno1: Aluno = new Aluno("ismael henrique" , 20251234 , "Economia");
let aluno2: Aluno = new Aluno("hamud habibi" , 12345658, "Educação Fisica");

aluno1.estudar("Juros Compostos");
aluno2.estudar("anatomia");

aluno1.entregarAtividade();
aluno2.entregarAtividade();

console.log("______________________________________________________________________")

let livro1: Livro = new Livro("A Flor e o Peixe" , ",Afonso Cruz" , 96 );
let livro2: Livro = new Livro("Comer e Beber," , " Filipe Melo e Juan Cavia",80 );

livro1.ler(96);
livro2.ler(80);

livro1.exibirDetalhes();
livro2.exibirDetalhes();

console.log("_________________________________________________________________________")

let carro1 : Carro = new Carro("Ford Mustang","Preto" , 1975);

let ligado : boolean = carro1.ligar();

if(ligado){
    carro1.acelerar(200);
}else{
    console.log("o carro não está ligado.")
}
let carro2 : Carro = new Carro("Fusca","vermelho" , 1953);

let ligado2 : boolean = carro2.ligar();

if(ligado2){
    carro2.acelerar(200);
}else{
    console.log("o fusca não está ligado.")
}
