import { NextResponse } from "next/server";
import { students } from "./students";

// GET - Display all students
export async function GET() {
  return NextResponse.json(students);
}

// POST - Insert a new student
export async function POST(request: Request) {
  const body = await request.json();

  const newStudent = {
    id: students.length > 0
      ? Math.max(...students.map((student) => student.id)) + 1
      : 1,
    name: body.name,
    course: body.course,
  };

  students.push(newStudent);

  return NextResponse.json(
    {
      message: "Student added successfully",
      student: newStudent,
    },
    { status: 201 }
  );
}