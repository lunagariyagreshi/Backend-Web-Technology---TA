
import { NextResponse } from "next/server";
import pool from "@/lib/database/postgresql";

export async function GET() {
  try {
    const result = await pool.query("SELECT * FROM Student");

    return NextResponse.json(result.rows);
  } catch (error) {
    console.error("PostgreSQL Error:", error);

    return NextResponse.json(
      { message: "Failed to fetch students" },
      { status: 500 }
    );
  }
}
