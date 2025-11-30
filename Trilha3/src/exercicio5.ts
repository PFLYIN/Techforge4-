abstract class Funcionario {
  private nome: string;
  private salario: number;

  constructor(nome: string, salario: number) {
    this.nome = nome;
    this.salario = salario;
  }

  abstract calcularBonus(): number;

  getNome(): string {
    return this.nome;
  }

  getSalario(): number {
    return this.salario;
  }
}

class Gerente extends Funcionario {
  calcularBonus(): number {
    return this.getSalario() * 0.10;
  }
}

class Operario extends Funcionario {
  calcularBonus(): number {
    return this.getSalario() * 0.05;
  }
}

function calcularSalarioComBonus(funcionarios: Funcionario[]): void {
  console.log("=== Cálculo de Salário com Bônus ===\n");
  
  funcionarios.forEach(funcionario => {
    const salarioBase = funcionario.getSalario();
    const bonus = funcionario.calcularBonus();
    const salarioFinal = salarioBase + bonus;
    
    console.log(`Funcionário: ${funcionario.getNome()}`);
    console.log(`Cargo: ${funcionario.constructor.name}`);
    console.log(`Salário Base: R$ ${salarioBase.toFixed(2)}`);
    console.log(`Bônus: R$ ${bonus.toFixed(2)}`);
    console.log(`Salário Final: R$ ${salarioFinal.toFixed(2)}`);
    console.log("-".repeat(40));
  });
  
  const totalGasto = funcionarios.reduce((total, func) => {
    return total + func.getSalario() + func.calcularBonus();
  }, 0);
  
  console.log(`\nTotal gasto com salários e bônus: R$ ${totalGasto.toFixed(2)}`);
}

console.log("=== Exercício 5: Sistema de Funcionários ===\n");

const funcionarios: Funcionario[] = [
  new Gerente("Carlos Silva", 5000),
  new Gerente("Ana Santos", 6000),
  new Operario("João Souza", 2000),
  new Operario("Maria Oliveira", 2200),
  new Operario("Pedro Costa", 1800)
];

calcularSalarioComBonus(funcionarios);
console.log();
