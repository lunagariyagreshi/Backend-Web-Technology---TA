
import { NextResponse } from "next/server";
import clientPromise from "@/lib/database/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;

    const database = client.db(
      process.env.MONGODB_DATABASE
    );

    const students = await database
      .collection("students")
      .find({})
      .toArray();

    return NextResponse.json(students);
  } catch (error) {
    console.error("MongoDB Error:", error);

    return NextResponse.json(
      { message: "Failed to fetch students" },
      { status: 500 }
    );
  }
}
