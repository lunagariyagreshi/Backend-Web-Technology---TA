export default function Lab22Layout({ children }) {
  return (
    <div>
      <header>
        <h1>Lab 22 - Next.js</h1>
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