import { useCourseStore } from "../store/courseStore";

const GPA = () => {
  const gpa = useCourseStore((state) => state.gpa());
  return (
    <div style={{ marginTop: "16px" }}>
      <h4>GPA รวม: {gpa.toFixed(2)}</h4>
    </div>
  );
};

export default GPA;
