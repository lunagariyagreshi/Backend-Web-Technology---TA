import Link from "next/link";

export default function Lab21() {
  return (
    <div>
      <h1>Lab 21 - CSS and Templates</h1>

      <h2>Practical Questions</h2>

      <div>
        <Link href="/lab-21/question-3/template1">
         Template 1
        </Link>
      </div>

      <br />

      <div>
        <Link href="/lab-21/question-3/template2">
          Template 2
        </Link>
      </div>

      <br />

      <div>
        <Link href="/lab-21/question-3/template3">
          Template 3
        </Link>
      </div>
    </div>
  );
}