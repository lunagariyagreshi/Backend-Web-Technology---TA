import type { ReactNode } from "react";

export default function Lab23Layout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div>
      <header>
        <h1>Lab 23 - Next.js</h1>
        <hr />
      </header>

      <main>{children}</main>

      <hr />

      <footer>
        <p>Next.js Practical</p>
      </footer>
    </div>
  );
}