
import { NextRequest, NextResponse } from "next/server";
import pool from "@/lib/database/mysql";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const [rows] = await pool.query(
      "SELECT * FROM Student WHERE StudentID = ?",
      [id]
    );

    const students = rows as any[];

    if (students.length === 0) {
      return NextResponse.json(
        { message: "Student not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(students[0]);
  } catch (error) {
    console.error("MySQL Error:", error);

    return NextResponse.json(
      { message: "Failed to fetch student" },
      { status: 500 }
    );
  }
}
