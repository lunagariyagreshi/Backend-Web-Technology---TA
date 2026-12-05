import Link from "next/link";

export default function Question1() {
  return (
    <div>
      <h1>Question 1: Route Groups</h1>

      <h2>Part A</h2>
      <Link href="/lab-22/question-1/part-a/login">
        Auth Login
      </Link>
      <br />
      <Link href="/lab-22/question-1/part-a/register">
        Auth Register
      </Link>
      <br />
      <Link href="/lab-22/question-1/part-a/dashboard">
        Admin Dashboard
      </Link><hr/><hr/>

      <h2>Part C</h2>
      <Link href="/lab-22/question-1/part-c/login">
        Auth Login
      </Link>
      <br />
      <Link href="/lab-22/question-1/part-c/dashboard">
        Admin Dashboard
      </Link>
      <br />
      <Link href="/lab-22/question-1/part-c/profile">
        Client Profile
      </Link>
    </div>
  );
}