interface Livro {
  titulo: string;
  autor: string;
  disponivel: boolean;
}

class Biblioteca {
  private livros: Livro[];

  constructor() {
    this.livros = [];
  }

  adicionarLivro(livro: Livro): void {
    this.livros.push(livro);
    console.log(`Livro "${livro.titulo}" de ${livro.autor} adicionado à biblioteca`);
  }

  buscarLivrosDisponiveis(): Livro[] {
    return this.livros.filter(livro => livro.disponivel === true);
  }

  listarTodosLivros(): void {
    console.log("\n--- Todos os Livros ---");
    this.livros.forEach(livro => {
      const status = livro.disponivel ? "Disponível" : "Indisponível";
      console.log(`"${livro.titulo}" - ${livro.autor} [${status}]`);
    });
  }
}

console.log("=== Exercício 4: Biblioteca ===");
const biblioteca = new Biblioteca();

biblioteca.adicionarLivro({ titulo: "1984", autor: "George Orwell", disponivel: true });
biblioteca.adicionarLivro({ titulo: "Dom Casmurro", autor: "Machado de Assis", disponivel: false });
biblioteca.adicionarLivro({ titulo: "O Senhor dos Anéis", autor: "J.R.R. Tolkien", disponivel: true });
biblioteca.adicionarLivro({ titulo: "Harry Potter", autor: "J.K. Rowling", disponivel: false });
biblioteca.adicionarLivro({ titulo: "Clean Code", autor: "Robert Martin", disponivel: true });

biblioteca.listarTodosLivros();

console.log("\n--- Livros Disponíveis ---");
const livrosDisponiveis = biblioteca.buscarLivrosDisponiveis();
livrosDisponiveis.forEach(livro => {
  console.log(`"${livro.titulo}" - ${livro.autor}`);
});
console.log(`\nTotal de livros disponíveis: ${livrosDisponiveis.length}`);
console.log();
