abstract class VoteSystem {
  abstract voteFor(candidate: string): void;
  abstract getResults(): object;
}

class Election extends VoteSystem {
  private votes: Record<string, number>;

  constructor() {
    super();
    this.votes = {};
  }

  voteFor(candidate: string): void {
    if (this.votes[candidate]) {
      this.votes[candidate]++;
    } else {
      this.votes[candidate] = 1;
    }
    console.log(`Voto registrado para ${candidate}!`);
  }

  getResults(): object {
    return { ...this.votes };
  }
}

class Poll extends VoteSystem {
  private votes: Record<string, number>;

  constructor() {
    super();
    this.votes = {};
  }

  voteFor(candidate: string): void {
    if (this.votes[candidate]) {
      this.votes[candidate]++;
    } else {
      this.votes[candidate] = 1;
    }
    console.log(`Voto registrado para ${candidate}!`);
  }

  getResults(): object {
    const sortedCandidates = Object.entries(this.votes)
      .sort((a, b) => b[1] - a[1])
      .map(([candidate, votes]) => ({ candidate, votes }));
    
    return sortedCandidates;
  }
}

console.log("=== Exercício 4: Sistema de Votação ===\n");

console.log("--- Eleição ---");
const eleicao = new Election();
eleicao.voteFor("Candidato A");
eleicao.voteFor("Candidato B");
eleicao.voteFor("Candidato A");
eleicao.voteFor("Candidato C");
eleicao.voteFor("Candidato A");
eleicao.voteFor("Candidato B");
eleicao.voteFor("Candidato C");
eleicao.voteFor("Candidato C");
eleicao.voteFor("Candidato C");

console.log("\nResultados da Eleição:");
console.log(eleicao.getResults());

console.log("\n--- Enquete ---");
const enquete = new Poll();
enquete.voteFor("Pizza");
enquete.voteFor("Hambúrguer");
enquete.voteFor("Pizza");
enquete.voteFor("Sushi");
enquete.voteFor("Pizza");
enquete.voteFor("Hambúrguer");
enquete.voteFor("Sushi");
enquete.voteFor("Sushi");
enquete.voteFor("Sushi");
enquete.voteFor("Taco");

console.log("\nResultados da Enquete (ordenados por votos):");
const resultadosEnquete = enquete.getResults() as Array<{ candidate: string; votes: number }>;
resultadosEnquete.forEach((item, index) => {
  console.log(`${index + 1}º lugar: ${item.candidate} - ${item.votes} voto(s)`);
});

console.log();
