import React from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoFilter from "./components/TodoFilter";
import CourseForm from "./components/CourseForm";
import CourseList from "./components/CourseList";
import CourseDrop from "./components/CourseDrop";
import GPA from "./components/GPA";

function App() {
  return (
    <div style={{ display: "flex", gap: "50px", padding: "20px" }}>
      <div style={{ flex: 1 }}>
        <h2>TodoList</h2>
        <TodoForm />
        <TodoFilter />
        <TodoList />
      </div>
      <div style={{ flex: 1 }}>
        <h2>ระบบรายวิชา</h2>
        <CourseForm />
        <CourseList />
        <CourseDrop />
        <GPA />
      </div>
    </div>
  );
}

export default App;
