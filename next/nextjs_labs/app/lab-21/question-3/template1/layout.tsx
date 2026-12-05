export default function PortfolioLayout({ children }) {
  return (
    <div>
      <header style={{
        backgroundColor: "#111827",
        color: "white",
        padding: "20px",
        textAlign: "center"
      }}>
        <h2>My Portfolio</h2>

        <nav>
          <a href="/lab-21/question-3/template1"
            style={{ color: "white", margin: "15px" }}>
            Home
          </a>

          <a href="#about"
            style={{ color: "white", margin: "15px" }}>
            About
          </a>

          <a href="#projects"
            style={{ color: "white", margin: "15px" }}>
            Projects
          </a>
        </nav>
      </header>

      <main>{children}</main>

      <footer style={{
        backgroundColor: "#111827",
        color: "white",
        padding: "15px",
        textAlign: "center"
      }}>
        <p>© 2026 My Portfolio</p>
      </footer>
    </div>
  );
}