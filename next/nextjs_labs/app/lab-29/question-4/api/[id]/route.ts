import { NextResponse } from "next/server";
import prisma from "@/lib/database/prisma";

// DELETE TASK BY ID
export async function DELETE(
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

    const deletedTask = await prisma.task.delete({
      where: {
        TaskID: taskId,
      },
    });

    return NextResponse.json({
      message: "Task deleted successfully",
      data: deletedTask,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Task not found or deletion failed" },
      { status: 404 }
    );
  }
}