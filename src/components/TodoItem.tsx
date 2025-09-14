import { useTodoStore, Todo } from "../store/todoStore";

interface Props {
  todo: Todo;
}

const TodoItem = ({ todo }: Props) => {
  const toggleTodo = useTodoStore((state) => state.toggleTodo);
  const deleteTodo = useTodoStore((state) => state.deleteTodo);

  return (
    <div style={{ display: "flex", alignItems: "center", marginBottom: "8px" }}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
        style={{ marginRight: "10px" }}
      />
      <span style={{ flex: 1, textDecoration: todo.completed ? "line-through" : "none" }}>
        {todo.title}
      </span>
      <button
        onClick={() => deleteTodo(todo.id)}
        style={{
          backgroundColor: "#f44336",
          color: "white",
          border: "none",
          padding: "4px 8px",
          borderRadius: "4px",
          cursor: "pointer"
        }}
      >
        ลบ
      </button>
    </div>
  );
};

export default TodoItem;
