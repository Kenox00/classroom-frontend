import { Subject } from "@/types";

export const DEPARTMENT = ['Computer Science','Mathematics','English','Physics'];
export const  DEPARTMENT_OPTIONS = DEPARTMENT.map((dept)=>({
  value:dept,
  label:dept,
}))

export const MOCK_SUBJECTS: Subject[] = [
  {
    id: 1,
    code: "CS201",
    name: "Data Structures and Algorithms",
    department: "Computer Science",
    description: "Introduction to fundamental data structures including arrays, linked lists, trees, and graphs. Covers algorithm analysis, sorting, searching, and optimization techniques.",
    createdAt: new Date("2024-09-01")
  },
  {
    id: 2,
    code: "MATH301",
    name: "Linear Algebra",
    department: "Mathematics",
    description: "Study of vector spaces, matrices, linear transformations, eigenvalues and eigenvectors. Applications to systems of linear equations and computational mathematics.",
    createdAt: new Date("2024-09-02")
  },
  {
    id: 3,
    code: "PHYS101",
    name: "Introduction to Physics",
    department: "Physics",
    description: "Fundamental principles of mechanics, thermodynamics, and wave phenomena. Laboratory experiments complement theoretical concepts with hands-on applications.",
    createdAt: new Date("2024-09-03")
  }
];