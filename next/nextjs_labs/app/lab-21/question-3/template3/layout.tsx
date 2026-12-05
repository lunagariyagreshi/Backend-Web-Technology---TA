export default function EducationLayout({ children }) {
  return (
    <div>
      <header style={{
        backgroundColor: "#1e40af",
        color: "white",
        padding: "20px",
        textAlign: "center"
      }}>
        <h1>Learning Academy</h1>

        <nav>
          <a href="/lab-21/question-3/template3"
            style={{ color: "white", margin: "15px" }}>
            Home
          </a>

          <a href="#courses"
            style={{ color: "white", margin: "15px" }}>
            Courses
          </a>

          <a href="#about"
            style={{ color: "white", margin: "15px" }}>
            About
          </a>
        </nav>
      </header>

      <main>{children}</main>

      <footer style={{
        backgroundColor: "#1e40af",
        color: "white",
        padding: "20px",
        textAlign: "center"
      }}>
        <p>© 2026 Learning Academy</p>
      </footer>
    </div>
  );
}