
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/database/prisma";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const taskId = Number(id);

    if (!Number.isInteger(taskId) || taskId <= 0) {
      return NextResponse.json(
        { message: "Invalid Task ID" },
        { status: 400 }
      );
    }

    const task = await prisma.task.findUnique({
      where: {
        TaskID: taskId,
      },
    });

    if (!task) {
      return NextResponse.json(
        { message: "Task not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(task);
  } catch (error) {
    console.error("Prisma Error:", error);

    return NextResponse.json(
      { message: "Failed to fetch task" },
      { status: 500 }
    );
  }
}
