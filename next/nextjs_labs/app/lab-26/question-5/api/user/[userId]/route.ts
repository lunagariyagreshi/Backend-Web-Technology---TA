
import { NextRequest, NextResponse } from "next/server";
import pool from "@/lib/database/mysql";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  try {
    const { userId } = await params;

    const [rows] = await pool.query(
      `SELECT 
        Task.TaskID,
        Task.TaskTitle,
        Task.TaskDescription,
        Task.IsCompleted,
        Task.UserID,
        User.UserName
       FROM Task
       INNER JOIN User ON Task.UserID = User.UserID
       WHERE Task.UserID = ?`,
      [userId]
    );

    return NextResponse.json(rows);
  } catch (error) {
    console.error("MySQL Error:", error);

    return NextResponse.json(
      { message: "Failed to fetch user tasks" },
      { status: 500 }
    );
  }
}
