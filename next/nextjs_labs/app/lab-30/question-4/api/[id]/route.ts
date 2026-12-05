import { NextResponse } from "next/server";
import prisma from "@/lib/database/prisma";

// UPDATE TASK
export async function PUT(
  request: Request,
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

    const body = await request.json();

    const {
      TaskTitle,
      TaskDescription,
      IsCompleted,
      UserID,
    } = body;

    if (
      !TaskTitle ||
      !Number.isInteger(Number(UserID)) ||
      Number(UserID) <= 0
    ) {
      return NextResponse.json(
        { message: "Task title and valid User ID are required" },
        { status: 400 }
      );
    }

    // Check whether user exists
    const user = await prisma.user.findUnique({
      where: {
        UserID: Number(UserID),
      },
    });

    if (!user) {
      return NextResponse.json(
        { message: "User does not exist" },
        { status: 404 }
      );
    }

    // UPDATE TASK
    const updatedTask = await prisma.task.update({
      where: {
        TaskID: taskId,
      },
      data: {
        TaskTitle,
        TaskDescription: TaskDescription || null,
        IsCompleted: Boolean(IsCompleted),
        UserID: Number(UserID),
      },
    });

    return NextResponse.json({
      message: "Task updated successfully",
      data: updatedTask,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Task not found or update failed" },
      { status: 404 }
    );
  }
}