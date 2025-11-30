abstract class Inventory {
  abstract addItem(item: string, quantity: number): void;
  abstract removeItem(item: string): void;
  abstract getInventory(): Record<string, number>;
}

class WarehouseInventory extends Inventory {
  private inventory: Record<string, number>;

  constructor() {
    super();
    this.inventory = {};
  }

  addItem(item: string, quantity: number): void {
    if (this.inventory[item]) {
      this.inventory[item] += quantity;
      console.log(`[Armazém] ${quantity} unidades de "${item}" adicionadas. Total: ${this.inventory[item]}`);
    } else {
      this.inventory[item] = quantity;
      console.log(`[Armazém] Item "${item}" adicionado com ${quantity} unidades.`);
    }
  }

  removeItem(item: string): void {
    if (this.inventory[item]) {
      delete this.inventory[item];
      console.log(`[Armazém] Item "${item}" removido do inventário.`);
    } else {
      console.log(`[Armazém] Item "${item}" não encontrado no inventário.`);
    }
  }

  getInventory(): Record<string, number> {
    return { ...this.inventory };
  }
}

class StoreInventory extends Inventory {
  private inventory: Record<string, number>;
  private readonly MAX_QUANTITY = 10;

  constructor() {
    super();
    this.inventory = {};
  }

  addItem(item: string, quantity: number): void {
    const currentQuantity = this.inventory[item] || 0;
    const newQuantity = currentQuantity + quantity;

    if (newQuantity > this.MAX_QUANTITY) {
      console.log(`[Loja] Não é possível adicionar ${quantity} unidades de "${item}". Limite máximo: ${this.MAX_QUANTITY} unidades.`);
      console.log(`[Loja] Quantidade atual: ${currentQuantity}. Tentando adicionar: ${quantity}. Total seria: ${newQuantity}`);
    } else {
      this.inventory[item] = newQuantity;
      console.log(`[Loja] ${quantity} unidades de "${item}" adicionadas. Total: ${this.inventory[item]}`);
    }
  }

  removeItem(item: string): void {
    if (this.inventory[item]) {
      delete this.inventory[item];
      console.log(`[Loja] Item "${item}" removido do inventário.`);
    } else {
      console.log(`[Loja] Item "${item}" não encontrado no inventário.`);
    }
  }

  getInventory(): Record<string, number> {
    return { ...this.inventory };
  }
}

console.log("=== Exercício 2: Inventário de Itens ===\n");

console.log("--- Inventário do Armazém ---");
const armazem = new WarehouseInventory();
armazem.addItem("Notebook", 50);
armazem.addItem("Mouse", 100);
armazem.addItem("Teclado", 75);
armazem.addItem("Notebook", 30);

console.log("\nInventário do Armazém:");
console.log(armazem.getInventory());

armazem.removeItem("Mouse");
console.log("\nInventário após remoção:");
console.log(armazem.getInventory());

console.log("\n--- Inventário da Loja ---");
const loja = new StoreInventory();
loja.addItem("Smartphone", 5);
loja.addItem("Tablet", 8);
loja.addItem("Smartphone", 3);
loja.addItem("Tablet", 5);

console.log("\nInventário da Loja:");
console.log(loja.getInventory());

loja.removeItem("Tablet");
console.log("\nInventário após remoção:");
console.log(loja.getInventory());

console.log();
