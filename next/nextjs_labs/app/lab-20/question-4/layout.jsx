import Link from "next/link";

export default function NavigationLayout({ children }) {
  return (
    <div>
      <header>
        <h1>My Website</h1>
      </header>

      <nav>
        <Link href="/lab-20/question-4/home">
          Home
        </Link>
        {" | "}

        <Link href="/lab-20/question-4/about">
          About
        </Link>
        {" | "}

        <Link href="/lab-20/question-4/contact">
          Contact
        </Link>
      </nav>

      <hr />

      <main>
        {children}
      </main>

      <footer>
        <p>Copyright 2026</p>
      </footer>
    </div>
  );
}