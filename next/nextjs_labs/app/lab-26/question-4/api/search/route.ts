
import { NextRequest, NextResponse } from "next/server";
import pool from "@/lib/database/mysql";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const name = searchParams.get("name");

    if (!name) {
      return NextResponse.json(
        { message: "Please provide a student name" },
        { status: 400 }
      );
    }

    const [rows] = await pool.query(
      "SELECT * FROM Student WHERE StudentName LIKE ?",
      [`%${name}%`]
    );

//     %Rahul% → Finds names containing Rahul.
// Rahul% → Finds names starting with Rahul.
// %Rahul → Finds names ending with Rahul.

    return NextResponse.json(rows);
  } catch (error) {
    console.error("MySQL Error:", error);

    return NextResponse.json(
      { message: "Search failed" },
      { status: 500 }
    );
  }
}
