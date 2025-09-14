import { create } from "zustand";

export interface Course {
  id: string;
  nameTH: string;
  nameEN: string;
  credit: number;
  teacher: string;
  grade: number;
}

interface CourseStore {
  courses: Course[];
  droppedCourses: Course[];
  addCourse: (course: Course) => void;
  dropCourse: (id: string) => void;
  gpa: () => number;
}

export const useCourseStore = create<CourseStore>((set, get) => ({
  courses: [],
  droppedCourses: [],
  addCourse: (course) =>
    set((state) => ({ courses: [...state.courses, course] })),
  dropCourse: (id) =>
    set((state) => {
      const courseToDrop = get().courses.find((c) => c.id === id);
      return {
        courses: get().courses.filter((c) => c.id !== id),
        droppedCourses: courseToDrop
          ? [...get().droppedCourses, courseToDrop]
          : get().droppedCourses,
      };
    }),
  gpa: () => {
    const courses = get().courses;
    if (courses.length === 0) return 0;
    const totalPoints = courses.reduce((sum, c) => sum + c.grade * c.credit, 0);
    const totalCredits = courses.reduce((sum, c) => sum + c.credit, 0);
    return totalCredits === 0 ? 0 : totalPoints / totalCredits;
  },
}));
