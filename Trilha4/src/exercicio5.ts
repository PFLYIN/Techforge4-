interface LivroBiblioteca {
  titulo: string;
  autor: string;
  genero: string;
  disponivel: boolean;
}

class BibliotecaGestao {
  private livros: LivroBiblioteca[];

  constructor() {
    this.livros = [];
  }

  adicionarLivro(livro: LivroBiblioteca): void {
    this.livros.push(livro);
  }

  filtrarPorGenero(genero: string): LivroBiblioteca[] {
    return this.livros.filter(livro => 
      livro.genero.toLowerCase() === genero.toLowerCase()
    );
  }

  buscarPorAutor(autor: string): LivroBiblioteca[] {
    return this.livros.filter(livro => 
      livro.autor.toLowerCase().includes(autor.toLowerCase())
    );
  }

  obterLivrosDisponiveisOrdenados(): LivroBiblioteca[] {
    return this.livros
      .filter(livro => livro.disponivel === true)
      .sort((a, b) => a.titulo.localeCompare(b.titulo));
  }

  listarLivros(livros: LivroBiblioteca[], titulo: string): void {
    console.log(`\n--- ${titulo} ---`);
    if (livros.length === 0) {
      console.log("Nenhum livro encontrado.");
    } else {
      livros.forEach(livro => {
        const status = livro.disponivel ? "✓" : "✗";
        console.log(`[${status}] "${livro.titulo}" - ${livro.autor} (${livro.genero})`);
      });
      console.log(`Total: ${livros.length} livro(s)`);
    }
  }
}

console.log("=== Exercício 5: Gestão Avançada de Biblioteca ===\n")
const bibliotecaGestao = new BibliotecaGestao();

bibliotecaGestao.adicionarLivro({ titulo: "1984", autor: "George Orwell", genero: "Ficção", disponivel: true });
bibliotecaGestao.adicionarLivro({ titulo: "A Revolução dos Bichos", autor: "George Orwell", genero: "Ficção", disponivel: false });
bibliotecaGestao.adicionarLivro({ titulo: "Dom Casmurro", autor: "Machado de Assis", genero: "Romance", disponivel: true });
bibliotecaGestao.adicionarLivro({ titulo: "O Senhor dos Anéis", autor: "J.R.R. Tolkien", genero: "Fantasia", disponivel: true });
bibliotecaGestao.adicionarLivro({ titulo: "O Hobbit", autor: "J.R.R. Tolkien", genero: "Fantasia", disponivel: false });
bibliotecaGestao.adicionarLivro({ titulo: "Harry Potter e a Pedra Filosofal", autor: "J.K. Rowling", genero: "Fantasia", disponivel: true });
bibliotecaGestao.adicionarLivro({ titulo: "Clean Code", autor: "Robert Martin", genero: "Tecnologia", disponivel: true });
bibliotecaGestao.adicionarLivro({ titulo: "Código Limpo", autor: "Robert Martin", genero: "Tecnologia", disponivel: false });

const livrosFantasia = bibliotecaGestao.filtrarPorGenero("Fantasia");
bibliotecaGestao.listarLivros(livrosFantasia, "Livros de Fantasia");

const livrosOrwell = bibliotecaGestao.buscarPorAutor("George Orwell");
bibliotecaGestao.listarLivros(livrosOrwell, "Livros de George Orwell");

const livrosMartin = bibliotecaGestao.buscarPorAutor("Martin");
bibliotecaGestao.listarLivros(livrosMartin, "Livros de autores com 'Martin' no nome");

const livrosDisponiveisOrdenados = bibliotecaGestao.obterLivrosDisponiveisOrdenados();
bibliotecaGestao.listarLivros(livrosDisponiveisOrdenados, "Livros Disponíveis (Ordenados Alfabeticamente)");

console.log();
