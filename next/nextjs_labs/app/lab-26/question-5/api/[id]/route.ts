
import { NextRequest, NextResponse } from "next/server";
import pool from "@/lib/database/mysql";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const [rows] = await pool.query(
      "SELECT * FROM Task WHERE TaskID = ?",
      [id]
    );

    const tasks = rows as any[];

    if (tasks.length === 0) {
      return NextResponse.json(
        { message: "Task not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(tasks[0]);
  } catch (error) {
    console.error("MySQL Error:", error);

    return NextResponse.json(
      { message: "Failed to fetch task" },
      { status: 500 }
    );
  }
}
