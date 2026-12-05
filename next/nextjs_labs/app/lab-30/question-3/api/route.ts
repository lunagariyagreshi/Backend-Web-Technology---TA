import { NextResponse } from "next/server";
import prisma from "@/lib/database/prisma";
import bcrypt from "bcryptjs";

// CHANGE PASSWORD
export async function PUT(request: Request) {
  try {
    const body = await request.json();

    const { UserID, CurrentPassword, NewPassword } = body;

    // Validation
    if (!UserID || !CurrentPassword || !NewPassword) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    if (NewPassword.length < 6) {
      return NextResponse.json(
        { message: "New password must contain at least 6 characters" },
        { status: 400 }
      );
    }

    // Find user
    const user = await prisma.user.findUnique({
      where: {
        UserID: Number(UserID),
      },
    });

    if (!user) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      );
    }

    // Verify current password
    const isPasswordCorrect = await bcrypt.compare(
      CurrentPassword,
      user.Password
    );

    if (!isPasswordCorrect) {
      return NextResponse.json(
        { message: "Current password is incorrect" },
        { status: 400 }
      );
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(NewPassword, 10);

    // Update password in database
    await prisma.user.update({
      where: {
        UserID: Number(UserID),
      },
      data: {
        Password: hashedPassword,
      },
    });

    return NextResponse.json({
      message: "Password changed successfully",
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Failed to change password" },
      { status: 500 }
    );
  }
}