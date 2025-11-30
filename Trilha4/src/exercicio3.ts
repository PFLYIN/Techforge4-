interface ProdutoLoja {
  codigo: number;
  nome: string;
}

class Loja {
  private produtos: ProdutoLoja[];

  constructor() {
    this.produtos = [];
  }

  adicionarProduto(produto: ProdutoLoja): void {
    this.produtos.push(produto);
    console.log(`Produto "${produto.nome}" adicionado com código ${produto.codigo}`);
  }

  buscarProdutoPorCodigo(codigo: number): ProdutoLoja | undefined {
    return this.produtos.find(produto => produto.codigo === codigo);
  }

  listarProdutos(): void {
    console.log("\n--- Lista de Produtos ---");
    this.produtos.forEach(produto => {
      console.log(`Código: ${produto.codigo} | Nome: ${produto.nome}`);
    });
  }
}

console.log("=== Exercício 3: Busca de Produtos ===");
const loja = new Loja();

loja.adicionarProduto({ codigo: 101, nome: "Smartphone" });
loja.adicionarProduto({ codigo: 102, nome: "Tablet" });
loja.adicionarProduto({ codigo: 103, nome: "Smartwatch" });

loja.listarProdutos();

console.log("\n--- Buscando Produtos ---");
const produtoEncontrado = loja.buscarProdutoPorCodigo(102);
if (produtoEncontrado) {
  console.log(`Produto encontrado: ${produtoEncontrado.nome} (Código: ${produtoEncontrado.codigo})`);
} else {
  console.log("Produto não encontrado");
}

const produtoNaoEncontrado = loja.buscarProdutoPorCodigo(999);
if (produtoNaoEncontrado) {
  console.log(`Produto encontrado: ${produtoNaoEncontrado.nome}`);
} else {
  console.log("Produto com código 999 não encontrado");
}
console.log();
