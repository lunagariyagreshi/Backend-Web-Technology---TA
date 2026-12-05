
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/database/prisma";

export async function GET(request: NextRequest) {
  try {
    const title = request.nextUrl.searchParams.get("title");

    if (!title) {
      return NextResponse.json(
        { message: "Please provide a task title" },
        { status: 400 }
      );
    }

    const tasks = await prisma.task.findMany({
      where: {
        TaskTitle: {
          contains: title,
        },
      },
    });

    return NextResponse.json(tasks);
  } catch (error) {
    console.error("Prisma Error:", error);

    return NextResponse.json(
      { message: "Search failed" },
      { status: 500 }
    );
  }
}
