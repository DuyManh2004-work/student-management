import type { Student } from "@/types/student";

export const mockStudents = [
  {
    id: "student-001",
    studentCode: "STU-0001",
    fullName: "Nguyễn Minh An",
    email: "minh.an@example.com",
    phone: "0900000001",
    dateOfBirth: "2004-03-12",
    gender: "Male",
    address: "Quận 1, Thành phố Hồ Chí Minh",
    avatarUrl: null,
    avatarPublicId: null,
    createdAt: new Date("2024-01-15T08:00:00.000Z"),
    updatedAt: new Date("2024-01-15T08:00:00.000Z"),
  },
  {
    id: "student-002",
    studentCode: "STU-0002",
    fullName: "Trần Ngọc Mai",
    email: "ngoc.mai@example.com",
    phone: "0900000002",
    dateOfBirth: "2003-11-24",
    gender: "Female",
    address: "Quận Hải Châu, Thành phố Đà Nẵng",
    avatarUrl: null,
    avatarPublicId: null,
    createdAt: new Date("2024-02-20T08:00:00.000Z"),
    updatedAt: new Date("2024-02-20T08:00:00.000Z"),
  },
] satisfies readonly Student[];
