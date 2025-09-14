import { useTodoStore } from "../store/todoStore";

const TodoFilter = () => {
  const filter = useTodoStore((state) => state.todoFilter);
  const setFilter = useTodoStore((state) => state.setTodoFilter);

  return (
    <div style={{ marginTop: "10px", display: "flex", gap: "8px" }}>
      {["all", "active", "completed"].map((f) => (
        <button
          key={f}
          onClick={() => setFilter(f as "all" | "active" | "completed")}
          style={{
            padding: "4px 10px",
            borderRadius: "4px",
            border: "1px solid #ccc",
            backgroundColor: filter === f ? "#1976d2" : "#fff",
            color: filter === f ? "#fff" : "#000",
            cursor: "pointer",
          }}
        >
          {f === "all" ? "ทั้งหมด" : f === "active" ? "ยังไม่เสร็จ" : "เสร็จแล้ว"}
        </button>
      ))}
    </div>
  );
};

export default TodoFilter;
