
import { NextResponse } from "next/server";
import pool from "@/lib/database/mysql";

export async function GET() {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM Student"
    );

    return NextResponse.json(rows);
  } 
  catch (error) {
    console.error("MySQL Error:", error);

    return NextResponse.json(
      { message: "Failed to fetch students" },
      { status: 500 }
    );
  }
}
