// Exercício 2: Livro

class Livro {
  titulo: string;
  autor: string;
  paginas: number;
  lido: boolean;

  constructor(titulo: string, autor: string, paginas: number) {
    this.titulo = titulo;
    this.autor = autor;
    this.paginas = paginas;
    this.lido = false;
  }

  marcarComoLido(): void {
    this.lido = true;
    console.log(`O livro "${this.titulo}" foi marcado como lido.`);
  }

  obterInformacoes(): void {
    const status = this.lido ? "Lido" : "Não lido";
    console.log(`Título: ${this.titulo}`);
    console.log(`Autor: ${this.autor}`);
    console.log(`Páginas: ${this.paginas}`);
    console.log(`Status: ${status}`);
  }
}

// Teste
console.log("=== Exercício 2: Livro ===");
const livro = new Livro("1984", "George Orwell", 328);
livro.obterInformacoes();
console.log();
livro.marcarComoLido();
livro.obterInformacoes();
console.log();
