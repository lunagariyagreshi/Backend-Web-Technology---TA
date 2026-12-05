import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function POST() {
  const expiredAccessToken = jwt.sign(
    { userId: 1 },
    process.env.ACCESS_TOKEN_SECRET!,
    { expiresIn: "-10s" }
  );

  const refreshToken = jwt.sign(
    { userId: 1 },
    process.env.REFRESH_TOKEN_SECRET!,
    { expiresIn: "7d" }
  );

  const response = NextResponse.json({
    message: "Demo tokens generated",
    accessToken: "Expired access token generated",
    refreshToken: "Valid refresh token generated",
  });

  response.cookies.set("token", expiredAccessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
  });

  response.cookies.set("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
  });

  return response;
}