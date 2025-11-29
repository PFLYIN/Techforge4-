// Exercício 4: Temperatura

class Temperatura {
  valor: number; // em Celsius

  constructor(valorCelsius: number) {
    this.valor = valorCelsius;
  }

  paraFahrenheit(): number {
    return (this.valor * 9/5) + 32;
  }

  paraKelvin(): number {
    return this.valor + 273.15;
  }

  exibirConversoes(): void {
    console.log(`Temperatura em Celsius: ${this.valor.toFixed(2)}°C`);
    console.log(`Temperatura em Fahrenheit: ${this.paraFahrenheit().toFixed(2)}°F`);
    console.log(`Temperatura em Kelvin: ${this.paraKelvin().toFixed(2)}K`);
  }
}

// Teste
console.log("=== Exercício 4: Temperatura ===");
const temp = new Temperatura(25);
temp.exibirConversoes();
console.log();

const temp2 = new Temperatura(0);
temp2.exibirConversoes();
console.log();
