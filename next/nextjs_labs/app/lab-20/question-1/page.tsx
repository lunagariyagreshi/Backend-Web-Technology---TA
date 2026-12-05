import Link from "next/link";

export default function Question1() {
  return (
    <div>
      <h1>Question 1: Multiple Pages</h1>

      <Link href="/lab-20/question-1/home">
        Home Page
      </Link>
      <br />

      <Link href="/lab-20/question-1/about">
        About Page
      </Link>
      <br />

      <Link href="/lab-20/question-1/contact">
        Contact Page
      </Link>
    </div>
  );
}