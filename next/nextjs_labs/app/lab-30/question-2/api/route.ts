import { NextResponse } from "next/server";
import prisma from "@/lib/database/prisma";

// ADD TASK
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      TaskTitle,
      TaskDescription,
      IsCompleted,
      UserID,
    } = body;

    // Validation
    if (!TaskTitle || !Number.isInteger(Number(UserID)) ||
        Number(UserID) <= 0) {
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

    // Insert task using Prisma
    const newTask = await prisma.task.create({
      data: {
        TaskTitle: TaskTitle,
        TaskDescription: TaskDescription || null,
        IsCompleted: Boolean(IsCompleted),
        UserID: Number(UserID),
      },
    });

    return NextResponse.json(
      {
        message: "Task added successfully",
        data: newTask,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Failed to add task" },
      { status: 500 }
    );
  }
}