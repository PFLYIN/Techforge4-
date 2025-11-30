class Veiculo {
  mover(): void {
    console.log("O veículo está se movendo");
  }
}

class Carro extends Veiculo {
  mover(): void {
    console.log("O carro está dirigindo");
  }
}

class Bicicleta extends Veiculo {
  mover(): void {
    console.log("A bicicleta está pedalando");
  }
}

console.log("=== Exercício 1: Veículos ===");
const veiculo = new Veiculo();
const carro = new Carro();
const bicicleta = new Bicicleta();

veiculo.mover();
carro.mover();
bicicleta.mover();
console.log();
