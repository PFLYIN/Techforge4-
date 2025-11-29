// Exercício 1: Conta Bancária

class ContaBancaria {
  titular: string;
  saldo: number;

  constructor(titular: string, saldoInicial: number = 0) {
    this.titular = titular;
    this.saldo = saldoInicial;
  }

  depositar(valor: number): void {
    if (valor > 0) {
      this.saldo += valor;
      console.log(`Depósito de R$ ${valor.toFixed(2)} realizado. Saldo atual: R$ ${this.saldo.toFixed(2)}`);
    } else {
      console.log("Valor de depósito inválido!");
    }
  }

  sacar(valor: number): void {
    if (valor > 0 && valor <= this.saldo) {
      this.saldo -= valor;
      console.log(`Saque de R$ ${valor.toFixed(2)} realizado. Saldo atual: R$ ${this.saldo.toFixed(2)}`);
    } else if (valor > this.saldo) {
      console.log("Saldo insuficiente!");
    } else {
      console.log("Valor de saque inválido!");
    }
  }

  consultarSaldo(): void {
    console.log(`Titular: ${this.titular} | Saldo: R$ ${this.saldo.toFixed(2)}`);
  }
}

// Teste
console.log("=== Exercício 1: Conta Bancária ===");
const conta = new ContaBancaria("João Silva", 1000);
conta.consultarSaldo();
conta.depositar(500);
conta.sacar(200);
conta.sacar(2000);
console.log();
