import { useCourseStore } from "../store/courseStore";

const CourseList = () => {
  const courses = useCourseStore((state) => state.courses);
  const dropCourse = useCourseStore((state) => state.dropCourse);

  if (courses.length === 0) return <p>ยังไม่มีรายวิชา</p>;

  return (
    <div style={{ marginTop: "16px" }}>
      {courses.map((course) => (
        <div key={course.id} style={{ marginBottom: "8px" }}>
          <span>
            {course.nameTH} ({course.nameEN}) - {course.credit} หน่วยกิต - {course.teacher} - เกรด: {course.grade}
          </span>
          <button
            onClick={() => dropCourse(course.id)}
            style={{
              marginLeft: "10px",
              backgroundColor: "#f44336",
              color: "white",
              border: "none",
              padding: "4px 8px",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            ถอน
          </button>
        </div>
      ))}
    </div>
  );
};

export default CourseList;
