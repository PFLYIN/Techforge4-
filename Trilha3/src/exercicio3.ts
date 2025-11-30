class Pagamento {
  processar(): void {
    console.log("Processando pagamento...");
  }
}

class PagamentoCartao extends Pagamento {
  numeroCartao: string;

  constructor(numeroCartao: string) {
    super();
    this.numeroCartao = numeroCartao;
  }

  private validarCartao(): boolean {
    return this.numeroCartao.replace(/\s/g, '').length === 16;
  }

  processar(): void {
    console.log("Processando pagamento com cartão...");
    if (this.validarCartao()) {
      console.log(`Cartão ${this.numeroCartao} validado com sucesso!`);
      console.log("Pagamento aprovado!");
    } else {
      console.log("Número de cartão inválido!");
    }
  }
}

class PagamentoBoleto extends Pagamento {
  gerarCodigoBoleto(): string {
    const codigo = Math.random().toString().slice(2, 14);
    return `${codigo.slice(0, 5)}.${codigo.slice(5, 10)} ${codigo.slice(10)}`;
  }

  processar(): void {
    console.log("Processando pagamento com boleto...");
    const codigo = this.gerarCodigoBoleto();
    console.log(`Código do boleto gerado: ${codigo}`);
    console.log("Boleto gerado com sucesso! Aguardando pagamento.");
  }
}

function processarPagamentos(pagamentos: Pagamento[]): void {
  pagamentos.forEach((pagamento, index) => {
    console.log(`\nPagamento ${index + 1}:`);
    pagamento.processar();
  });
}

console.log("=== Exercício 3: Sistema de Pagamentos ===");
const pagamentos: Pagamento[] = [
  new PagamentoCartao("1234 5678 9012 3456"),
  new PagamentoBoleto(),
  new PagamentoCartao("1234 5678")
];

processarPagamentos(pagamentos);
console.log();
