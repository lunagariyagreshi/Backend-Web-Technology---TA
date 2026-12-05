import Link from "next/link";

export default function Lab20() {
  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">
        Lab 20 - Next.js Practical Questions
      </h2>

      <div className="list-group">

        <Link href="/lab-20/question-1" className="list-group-item list-group-item-action">
          Question 1: Create Home, Contact and About pages.
        </Link><br/><br/>

        <Link href="/lab-20/question-2" className="list-group-item list-group-item-action">
          Question 2: Create a Next.js application with basic Layout.
        </Link><br/><br/>

        <Link href="/lab-20/question-3" className="list-group-item list-group-item-action">
          Question 3: Create a Next.js application with Layout using Bootstrap.
        </Link><br/><br/>

        <Link href="/lab-20/question-4" className="list-group-item list-group-item-action">
          Question 4: Create navigation between different pages.
        </Link><br/><br/>

      </div>
    </div>
  );
}