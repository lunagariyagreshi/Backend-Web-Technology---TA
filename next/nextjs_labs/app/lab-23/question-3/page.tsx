import Link from "next/link";

export default function Question3() {
  return (
    <div>
      <h1>Question 3: CRUD Operations</h1>

      <p>Student CRUD API using an array.</p>

      <p>Base API URL:</p>

      <p>/lab-23/question-3/api</p>

      <Link href="/lab-23/question-3/api">
        View All Students (GET)
      </Link>
    </div>
  );
}