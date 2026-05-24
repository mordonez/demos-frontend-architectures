// src/app/mvc/controller/useTodoController.ts
// React hook — bridges user events → model mutations → re-render

import { useState, useCallback } from "react";
import { TodoModel, Todo } from "../model/TodoModel";

export function useTodoController(todoModel: TodoModel) {
  const [todos, setTodos] = useState<Todo[]>(() => todoModel.getTodos());

  const sync = useCallback(() => {
    setTodos(todoModel.getTodos());
  }, [todoModel]);

  const handleAdd = useCallback(
    (text: string) => {
      todoModel.addTodo(text);
      sync();
    },
    [todoModel, sync]
  );

  const handleToggle = useCallback(
    (id: string) => {
      todoModel.toggleTodo(id);
      sync();
    },
    [todoModel, sync]
  );

  const handleRemove = useCallback(
    (id: string) => {
      todoModel.removeTodo(id);
      sync();
    },
    [todoModel, sync]
  );

  return { todos, handleAdd, handleToggle, handleRemove };
}
