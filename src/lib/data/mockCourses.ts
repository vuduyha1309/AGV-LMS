import { CourseStatus } from "@prisma/client"

export interface MockCourse {
  id: string
  title: string
  description: string
  imageUrl: string
  status: CourseStatus
  studentCount: number
  lessonCount: number
}

export const mockCourses: MockCourse[] = [
  {
    id: "1",
    title: "Advanced React Patterns",
    description:
      "Master higher-order components, render props, and custom hooks for scalable applications.",
    imageUrl: "https://picsum.photos/400/225?random=3",
    status: "PUBLISHED",
    studentCount: 45,
    lessonCount: 12,
  },
  {
    id: "2",
    title: "UI/UX Design Fundamentals",
    description: "Learn the basics of color theory, typography, and layout with modern tools.",
    imageUrl: "https://picsum.photos/400/225?random=4",
    status: "PUBLISHED",
    studentCount: 120,
    lessonCount: 8,
  },
  {
    id: "3",
    title: "Node.js Microservices",
    description: "Building scalable backend services with Docker and Kubernetes.",
    imageUrl: "https://picsum.photos/400/225?random=5",
    status: "DRAFT",
    studentCount: 0,
    lessonCount: 20,
  },
]
