import { NextResponse } from "next/server";
import { students } from "../students";

// GET - Display student by ID
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const student = students.find(
    (s) => s.id === Number(id)
  );

  if (!student) {
    return NextResponse.json(
      { message: "Student not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(student);
}

// PUT - Update student by ID
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();

  const student = students.find(
    (s) => s.id === Number(id)
  );

  if (!student) {
    return NextResponse.json(
      { message: "Student not found" },
      { status: 404 }
    );
  }

  student.name = body.name;
  student.course = body.course;

  return NextResponse.json({
    message: "Student updated successfully",
    student: student,
  });
}

// DELETE - Delete student by ID
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const index = students.findIndex(
    (s) => s.id === Number(id)
  );

  if (index === -1) {
    return NextResponse.json(
      { message: "Student not found" },
      { status: 404 }
    );
  }

  students.splice(index, 1);

  return NextResponse.json({
    message: "Student deleted successfully",
  });
}