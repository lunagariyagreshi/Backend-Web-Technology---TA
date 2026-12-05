import { NextResponse } from "next/server";
import prisma from "@/lib/database/prisma";

// GET ALL TASKS
export async function GET() {
  try {
    const tasks = await prisma.task.findMany({
      orderBy: {
        TaskID: "asc",
      },
    });

    return NextResponse.json(tasks);

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Failed to fetch tasks" },
      { status: 500 }
    );
  }
}