class Animal {
  private energia: number;

  constructor(energiaInicial: number) {
    this.energia = energiaInicial;
  }

  comer(): void {
    this.energia += 10;
    console.log("Animal se alimentou. Energia aumentada!");
  }

  statusEnergia(): void {
    console.log(`Energia atual: ${this.energia}`);
  }

  protected getEnergia(): number {
    return this.energia;
  }

  protected setEnergia(valor: number): void {
    this.energia = valor;
  }
}

class Leao extends Animal {
  constructor() {
    super(80);
  }

  comer(): void {
    console.log("Leão está caçando...");
    const energiaAtual = this.getEnergia();
    this.setEnergia(energiaAtual - 20);
    console.log("Caça bem-sucedida! Recuperando energia...");
    this.setEnergia(this.getEnergia() + 30);
  }
}

class Passaro extends Animal {
  constructor() {
    super(50);
  }

  comer(): void {
    console.log("Pássaro está se alimentando de sementes...");
    this.setEnergia(this.getEnergia() + 15);
    console.log("Alimentação concluída!");
  }
}

console.log("=== Exercício 4: Animais e Energia ===");

const leao = new Leao();
console.log("--- Leão ---");
leao.statusEnergia();
leao.comer();
leao.statusEnergia();

console.log();

const passaro = new Passaro();
console.log("--- Pássaro ---");
passaro.statusEnergia();
passaro.comer();
passaro.statusEnergia();

console.log();

const animais: Animal[] = [new Leao(), new Passaro()];
console.log("--- Polimorfismo com Array de Animais ---");
animais.forEach((animal, index) => {
  console.log(`\nAnimal ${index + 1} (${animal.constructor.name}):`);
  animal.comer();
  animal.statusEnergia();
});

console.log();
