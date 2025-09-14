import { useCourseStore } from "../store/courseStore";

const CourseDrop = () => {
  const droppedCourses = useCourseStore((state) => state.droppedCourses);

  if (droppedCourses.length === 0) return <p>ยังไม่มีรายวิชาที่ถอน</p>;

  return (
    <div style={{ marginTop: "16px" }}>
      <h4>รายวิชาที่ถอนแล้ว</h4>
      {droppedCourses.map((course) => (
        <div key={course.id} style={{ marginBottom: "8px" }}>
          {course.nameTH} ({course.nameEN}) - {course.credit} หน่วยกิต - {course.teacher} - เกรด: {course.grade}
        </div>
      ))}
    </div>
  );
};

export default CourseDrop;
