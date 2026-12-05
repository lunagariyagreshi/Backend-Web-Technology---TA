
import { NextResponse } from "next/server";
import pool from "@/lib/database/mysql";

export async function GET() {
  try {
    const [rows] = await pool.query(
      `SELECT 
        Task.TaskID,
        Task.TaskTitle,
        Task.TaskDescription,
        Task.IsCompleted,
        Task.UserID,
        User.UserName
       FROM Task
       INNER JOIN User ON Task.UserID = User.UserID`
    );

    return NextResponse.json(rows);
  } catch (error) {
    console.error("MySQL Error:", error);

    return NextResponse.json(
      { message: "Failed to fetch tasks" },
      { status: 500 }
    );
  }
}
