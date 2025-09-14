import React, { useState } from "react";
import { useTodoStore } from "../store/todoStore";

const TodoForm = () => {
  const [title, setTitle] = useState("");
  const addTodo = useTodoStore((state) => state.addTodo);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTodo(title.trim());
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "10px" }}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="เพิ่ม Todo"
        style={{ padding: "6px", width: "70%", marginRight: "10px" }}
      />
      <button type="submit" style={{ padding: "6px 12px" }}>เพิ่ม</button>
    </form>
  );
};

export default TodoForm;
