
import { NextRequest, NextResponse } from "next/server";
import pool from "@/lib/database/mysql";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const title = searchParams.get("title");

    if (!title) {
      return NextResponse.json(
        { message: "Please provide a task title" },
        { status: 400 }
      );
    }

    const [rows] = await pool.query(
      "SELECT * FROM Task WHERE TaskTitle LIKE ?",
      [`%${title}%`]
    );

    return NextResponse.json(rows);
  } catch (error) {
    console.error("MySQL Error:", error);

    return NextResponse.json(
      { message: "Search failed" },
      { status: 500 }
    );
  }
}
