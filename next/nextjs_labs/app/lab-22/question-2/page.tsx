import Link from "next/link";

export default function Question2() {
  return (
    <div>
      <h1>Question 2: Dynamic Routes</h1>

      <h2>Part A - Dynamic ID</h2>
      <Link href="/lab-22/question-2/part-a/id/101">
        Student ID Example
      </Link>

      <h2>Part A - Prime Numbers</h2>
      <Link href="/lab-22/question-2/part-a/prime/10/50">
        Prime Numbers Between 10 and 50
      </Link>

      <h2>Part C - Pagination</h2>
      <Link href="/lab-22/question-2/part-c/pagination/1">
        Page 1
      </Link>
      <br />
      <Link href="/lab-22/question-2/part-c/pagination/2">
        Page 2
      </Link>
      <br />
      <Link href="/lab-22/question-2/part-c/pagination/3">
        Page 3
      </Link>
    </div>
  );
}