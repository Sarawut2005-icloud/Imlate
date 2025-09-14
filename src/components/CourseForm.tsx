import React, { useState } from "react";
import { useCourseStore } from "../store/courseStore";

const CourseForm = () => {
  const addCourse = useCourseStore((state) => state.addCourse);
  const [nameTH, setNameTH] = useState("");
  const [nameEN, setNameEN] = useState("");
  const [credit, setCredit] = useState(0);
  const [teacher, setTeacher] = useState("");
  const [grade, setGrade] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameTH.trim() || !nameEN.trim() || !teacher.trim()) return;

    addCourse({
      id: Date.now().toString(),
      nameTH: nameTH.trim(),
      nameEN: nameEN.trim(),
      credit,
      teacher: teacher.trim(),
      grade,
    });

    setNameTH("");
    setNameEN("");
    setCredit(0);
    setTeacher("");
    setGrade(0);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "10px" }}>
      <input
        value={nameTH}
        onChange={(e) => setNameTH(e.target.value)}
        placeholder="ชื่อวิชา (ไทย)"
        style={{ marginRight: "5px" }}
      />
      <input
        value={nameEN}
        onChange={(e) => setNameEN(e.target.value)}
        placeholder="ชื่อวิชา (อังกฤษ)"
        style={{ marginRight: "5px" }}
      />
      <input
        type="number"
        value={credit}
        onChange={(e) => setCredit(Number(e.target.value))}
        placeholder="หน่วยกิต"
        style={{ width: "70px", marginRight: "5px" }}
      />
      <input
        value={teacher}
        onChange={(e) => setTeacher(e.target.value)}
        placeholder="อาจารย์"
        style={{ marginRight: "5px" }}
      />
      <input
        type="number"
        value={grade}
        onChange={(e) => setGrade(Number(e.target.value))}
        placeholder="เกรด"
        style={{ width: "70px", marginRight: "5px" }}
      />
      <button type="submit">เพิ่มรายวิชา</button>
    </form>
  );
};

export default CourseForm;
