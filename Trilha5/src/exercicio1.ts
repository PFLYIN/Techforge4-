abstract class TaskManager {
  abstract addTask(task: string): void;
  abstract listTasks(): string[];
}

class Project extends TaskManager {
  private tasks: Set<string>;

  constructor() {
    super();
    this.tasks = new Set<string>();
  }

  addTask(task: string): void {
    if (this.tasks.has(task)) {
      console.log(`[Projeto] Tarefa "${task}" já existe!`);
    } else {
      this.tasks.add(task);
      console.log(`[Projeto] Tarefa "${task}" adicionada com sucesso!`);
    }
  }

  listTasks(): string[] {
    return Array.from(this.tasks);
  }
}

class DailyTasks extends TaskManager {
  private tasks: Set<string>;

  constructor() {
    super();
    this.tasks = new Set<string>();
  }

  addTask(task: string): void {
    if (this.tasks.has(task)) {
      console.log(`[Diária] Tarefa "${task}" já existe!`);
    } else {
      this.tasks.add(task);
      console.log(`[Diária] Tarefa "${task}" adicionada com sucesso!`);
    }
  }

  listTasks(): string[] {
    return Array.from(this.tasks);
  }
}

console.log("=== Exercício 1: Sistema de Tarefas e Projetos ===\n");

const projeto = new Project();
projeto.addTask("Desenvolver módulo de autenticação");
projeto.addTask("Criar testes unitários");
projeto.addTask("Documentar API");
projeto.addTask("Desenvolver módulo de autenticação");

console.log("\n--- Tarefas do Projeto ---");
projeto.listTasks().forEach((task, index) => {
  console.log(`${index + 1}. ${task}`);
});

console.log("\n");

const tarefasDiarias = new DailyTasks();
tarefasDiarias.addTask("Revisar e-mails");
tarefasDiarias.addTask("Reunião diária");
tarefasDiarias.addTask("Atualizar relatório");
tarefasDiarias.addTask("Revisar e-mails");

console.log("\n--- Tarefas Diárias ---");
tarefasDiarias.listTasks().forEach((task, index) => {
  console.log(`${index + 1}. ${task}`);
});

console.log();
