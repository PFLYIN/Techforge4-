abstract class FavoriteManager {
  abstract addFavorite(item: string): void;
  abstract getFavorites(): string[];
}

class MoviesFavoriteManager extends FavoriteManager {
  private favorites: Set<string>;

  constructor() {
    super();
    this.favorites = new Set<string>();
  }

  addFavorite(item: string): void {
    if (this.favorites.has(item)) {
      console.log(`[Filmes] "${item}" já está nos favoritos!`);
    } else {
      this.favorites.add(item);
      console.log(`[Filmes] "${item}" adicionado aos favoritos!`);
    }
  }

  getFavorites(): string[] {
    return Array.from(this.favorites).sort();
  }
}

class BooksFavoriteManager extends FavoriteManager {
  private favorites: string[];

  constructor() {
    super();
    this.favorites = [];
  }

  addFavorite(item: string): void {
    if (this.favorites.includes(item)) {
      console.log(`[Livros] "${item}" já está nos favoritos!`);
    } else {
      this.favorites.unshift(item);
      console.log(`[Livros] "${item}" adicionado aos favoritos (no início da lista)!`);
    }
  }

  getFavorites(): string[] {
    return [...this.favorites];
  }
}

console.log("=== Exercício 3: Gerenciador de Favoritos ===\n");

console.log("--- Filmes Favoritos ---");
const filmeFavoritos = new MoviesFavoriteManager();
filmeFavoritos.addFavorite("Matrix");
filmeFavoritos.addFavorite("Inception");
filmeFavoritos.addFavorite("Avatar");
filmeFavoritos.addFavorite("Interstellar");
filmeFavoritos.addFavorite("Matrix");

console.log("\nLista de filmes favoritos (ordenada alfabeticamente):");
filmeFavoritos.getFavorites().forEach((filme, index) => {
  console.log(`${index + 1}. ${filme}`);
});

console.log("\n--- Livros Favoritos ---");
const livrosFavoritos = new BooksFavoriteManager();
livrosFavoritos.addFavorite("1984");
livrosFavoritos.addFavorite("Dom Casmurro");
livrosFavoritos.addFavorite("O Senhor dos Anéis");
livrosFavoritos.addFavorite("Harry Potter");
livrosFavoritos.addFavorite("1984");

console.log("\nLista de livros favoritos (mais recente no início):");
livrosFavoritos.getFavorites().forEach((livro, index) => {
  console.log(`${index + 1}. ${livro}`);
});

console.log();
