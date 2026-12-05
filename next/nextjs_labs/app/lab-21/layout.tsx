export default function Lab21Layout({ children }) {
  return (
    <div>
      <header>
        <h2>Lab 21 Practical</h2>
        <hr />
      </header>

      <main>
        {children}
      </main>

      <hr />

      <footer>
        <p>Next.js Lab 21</p>
      </footer>
    </div>
  );
}