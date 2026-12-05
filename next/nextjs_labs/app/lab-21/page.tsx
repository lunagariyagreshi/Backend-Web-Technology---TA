import Link from "next/link";

export default function Lab21() {
  return (
    <div>
      <h2 className="text-center mb-4">
        Lab 21 - CSS and Templates
      </h2>

      <div className="list-group">

        <Link href="/lab-21/question-1" className="list-group-item list-group-item-action">
          Question 1: Apply CSS on the static website created in the previous lab.
        </Link><br/><br/>

        <Link href="/lab-21/question-2" className="list-group-item list-group-item-action">
          Question 2: Implement HTML/CSS template into NextJS application.
        </Link><br/><br/>

        <Link href="/lab-21/question-3" className="list-group-item list-group-item-action">
          Question 3: Implement minimum 3 different templates into NextJS application.
        </Link><br/><br/>

      </div>
    </div>
  );
}