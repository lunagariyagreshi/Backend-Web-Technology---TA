
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/database/prisma";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  try {
    const { userId } = await params;
    const id = Number(userId);

    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json(
        { message: "Invalid User ID" },
        { status: 400 }
      );
    }

    const tasks = await prisma.task.findMany({
      where: {
        UserID: id,
      },
    });

    return NextResponse.json(tasks);
  } catch (error) {
    console.error("Prisma Error:", error);

    return NextResponse.json(
      { message: "Failed to fetch user tasks" },
      { status: 500 }
    );
  }
}
