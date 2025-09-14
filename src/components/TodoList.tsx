import { useTodoStore } from "../store/todoStore";
import TodoItem from "./TodoItem";

const TodoList = () => {
  const todos = useTodoStore((state) => state.filteredTodos());

  if (todos.length === 0) return <p>ไม่มีรายการ</p>;

  return (
    <div style={{ marginTop: "16px" }}>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
};

export default TodoList;
