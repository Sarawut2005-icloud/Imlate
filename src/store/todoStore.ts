import { create } from "zustand";

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

interface TodoStore {
  todos: Todo[];
  addTodo: (title: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  todoFilter: "all" | "active" | "completed";
  setTodoFilter: (filter: "all" | "active" | "completed") => void;
  filteredTodos: () => Todo[];
}

export const useTodoStore = create<TodoStore>((set, get) => ({
  todos: [],
  addTodo: (title) =>
    set((state) => ({
      todos: [...state.todos, { id: Date.now().toString(), title, completed: false }],
    })),
  toggleTodo: (id) =>
    set((state) => ({
      todos: state.todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      ),
    })),
  deleteTodo: (id) =>
    set((state) => ({
      todos: state.todos.filter((t) => t.id !== id),
    })),
  todoFilter: "all",
  setTodoFilter: (filter) => set({ todoFilter: filter }),
  filteredTodos: () => {
    const { todos, todoFilter } = get();
    if (todoFilter === "completed") return todos.filter((t) => t.completed);
    if (todoFilter === "active") return todos.filter((t) => !t.completed);
    return todos;
  },
}));
