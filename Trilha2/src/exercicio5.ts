// Exercício 5: Agenda

class Agenda {
  compromissos: string[];

  constructor() {
    this.compromissos = [];
  }

  adicionarCompromisso(compromisso: string): void {
    this.compromissos.push(compromisso);
    console.log(`Compromisso "${compromisso}" adicionado à agenda.`);
  }

  listarCompromissos(): void {
    console.log("=== Lista de Compromissos ===");
    if (this.compromissos.length === 0) {
      console.log("Nenhum compromisso agendado.");
    } else {
      this.compromissos.forEach((compromisso, index) => {
        console.log(`${index + 1}. ${compromisso}`);
      });
    }
  }
}

// Teste
console.log("=== Exercício 5: Agenda ===");
const agenda = new Agenda();
agenda.listarCompromissos();
console.log();

agenda.adicionarCompromisso("Reunião com cliente às 10h");
agenda.adicionarCompromisso("Almoço com equipe às 12h");
agenda.adicionarCompromisso("Apresentação do projeto às 15h");
console.log();

agenda.listarCompromissos();
console.log();
