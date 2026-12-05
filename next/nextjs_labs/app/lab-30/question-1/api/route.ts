import { NextResponse } from "next/server";
import prisma from "@/lib/database/prisma";
import bcrypt from "bcryptjs";

// REGISTER USER
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { UserName, Password } = body;

    // Validation
    if (!UserName || !Password) {
      return NextResponse.json(
        { message: "Username and password are required" },
        { status: 400 }
      );
    }

    // Check existing username
    const existingUser = await prisma.user.findFirst({
      where: {
        UserName: UserName,
      },
    });

    if (existingUser) {
      return NextResponse.json(
        { message: "Username already exists" },
        { status: 409 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(Password, 10);

    // Insert user into database
    const newUser = await prisma.user.create({
      data: {
        UserName: UserName,
        Password: hashedPassword,
      },
    });

    return NextResponse.json(
      {
        message: "Registration successful",
        data: {
          UserID: newUser.UserID,
          UserName: newUser.UserName,
        },
      },
      { status: 201 }
    );

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Registration failed" },
      { status: 500 }
    );
  }
}