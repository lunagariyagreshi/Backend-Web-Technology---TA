import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    message: "Hello from Next.js Route Handler",
    method: "GET",
  });
}

export async function POST(request: Request) {
  const body = await request.json();

  return NextResponse.json({
    message: "POST request received successfully",
    data: body,
  });
}

//get request : http://localhost:3000/lab-23/question-2/api
//post req : http://localhost:3000/lab-23/question-2/api
// body :
// {
//   "name": "Greshi",
//   "subject": "Next.js"
// }