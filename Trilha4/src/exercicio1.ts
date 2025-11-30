interface Produto {
  id: number;
  nome: string;
  preco: number;
}

class ItemLoja implements Produto {
  id: number;
  nome: string;
  preco: number;

  constructor(id: number, nome: string, preco: number) {
    this.id = id;
    this.nome = nome;
    this.preco = preco;
  }

  exibirInformacoes(): void {
    console.log(`ID: ${this.id} | Nome: ${this.nome} | Preço: R$ ${this.preco.toFixed(2)}`);
  }
}

console.log("=== Exercício 1: Produtos ===");
const produto1 = new ItemLoja(1, "Notebook", 2500.00);
const produto2 = new ItemLoja(2, "Mouse", 50.00);
const produto3 = new ItemLoja(3, "Teclado", 150.00);

produto1.exibirInformacoes();
produto2.exibirInformacoes();
produto3.exibirInformacoes();
console.log();
