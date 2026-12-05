
import { NextResponse } from "next/server";
import prisma from "@/lib/database/prisma";

export async function GET() {
  try {
    const tasks = await prisma.task.findMany();

    return NextResponse.json(tasks);
  } catch (error) {
    console.error("Prisma Error:", error);

    return NextResponse.json(
      { message: "Failed to fetch tasks" },
      { status: 500 }
    );
  }
}
