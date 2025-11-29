// Exercício 3: Produto

class Produto {
  nome: string;
  preco: number;
  quantidade: number;

  constructor(nome: string, preco: number, quantidade: number) {
    this.nome = nome;
    this.preco = preco;
    this.quantidade = quantidade;
  }

  calcularValorEstoque(): number {
    return this.preco * this.quantidade;
  }

  exibirInformacoes(): void {
    console.log(`Produto: ${this.nome}`);
    console.log(`Preço unitário: R$ ${this.preco.toFixed(2)}`);
    console.log(`Quantidade em estoque: ${this.quantidade}`);
    console.log(`Valor total em estoque: R$ ${this.calcularValorEstoque().toFixed(2)}`);
  }
}

// Teste
console.log("=== Exercício 3: Produto ===");
const produto = new Produto("Notebook", 2500.00, 10);
produto.exibirInformacoes();
console.log();
