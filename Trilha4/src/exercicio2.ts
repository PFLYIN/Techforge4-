interface Documento {
  titulo: string;
  conteudo: string;
}

class Texto implements Documento {
  titulo: string;
  conteudo: string;

  constructor(titulo: string, conteudo: string) {
    this.titulo = titulo;
    this.conteudo = conteudo;
  }

  exibir(): string {
    return `Título: ${this.titulo}, Conteúdo: ${this.conteudo}`;
  }
}

console.log("=== Exercício 2: Documentos ===");
const texto1 = new Texto("Relatório Mensal", "Este é o relatório de vendas do mês de novembro.");
const texto2 = new Texto("Ata de Reunião", "Reunião realizada em 29/11/2025 com toda a equipe.");

console.log(texto1.exibir());
console.log(texto2.exibir());
console.log();
