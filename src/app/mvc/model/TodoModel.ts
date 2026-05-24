// src/app/mvc/model/TodoModel.ts
// Pure TypeScript — no React, no UI

export type Todo = { id: string; text: string; completed: boolean };

export class TodoModel {
  private todos: Todo[] = [
    { id: "1", text: "Read about MVC pattern", completed: true },
    { id: "2", text: "Build a demo app", completed: false },
  ];

  addTodo(text: string): void {
    this.todos.push({
      id: Date.now().toString(),
      text,
      completed: false,
    });
  }

  toggleTodo(id: string): void {
    const todo = this.todos.find((t) => t.id === id);
    if (todo) todo.completed = !todo.completed;
  }

  removeTodo(id: string): void {
    this.todos = this.todos.filter((t) => t.id !== id);
  }

  getTodos(): Todo[] {
    return [...this.todos];
  }
}
