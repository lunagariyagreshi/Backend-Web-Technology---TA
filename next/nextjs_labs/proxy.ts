import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

//lab-24

// Proxy handles all three questions
export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // QUESTION 1: Add pageNo=0 if missing
  if (pathname === "/lab-24/question-1") {
    const pageNo = request.nextUrl.searchParams.get("pageNo");

    if (pageNo === null) {
      const url = request.nextUrl.clone();
      url.searchParams.set("pageNo", "0");

      return NextResponse.redirect(url);
    }
  }

  // QUESTION 2: Check authentication token
  if (pathname === "/lab-24/question-2") {
    const token = request.cookies.get("token")?.value;

    if (!token) {
      return NextResponse.redirect(
        new URL("/lab-24/question-2/login", request.url)
      );
    }
  }

  // QUESTION 3: Refresh expired access token
  if (pathname === "/lab-24/question-3") {
    const token = request.cookies.get("token")?.value;

    if (!token) {
      return NextResponse.redirect(
        new URL("/lab-24/question-2/login", request.url)
      );
    }

    try {
      jwt.verify(token, process.env.ACCESS_TOKEN_SECRET!);
    } catch {
      const refreshToken = request.cookies.get("refreshToken")?.value;

      if (!refreshToken) {
        return NextResponse.redirect(
          new URL("/lab-24/question-2/login", request.url)
        );
      }

      const refreshResponse = await fetch(
        new URL("/lab-24/question-3/api/refresh", request.url),
        {
          method: "POST",
          headers: {
            Cookie: `refreshToken=${refreshToken}`,
          },
        }
      );

      if (!refreshResponse.ok) {
        return NextResponse.redirect(
          new URL("/lab-24/question-2/login", request.url)
        );
      }

      const newToken = refreshResponse.headers
        .get("set-cookie")
        ?.match(/token=([^;]+)/)?.[1];

      if (!newToken) {
        return NextResponse.redirect(
          new URL("/lab-24/question-2/login", request.url)
        );
      }

      const response = NextResponse.next();

      response.cookies.set("token", newToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
      });

      return response;
    }
  }

  return NextResponse.next();
}