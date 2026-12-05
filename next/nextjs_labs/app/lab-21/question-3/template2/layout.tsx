export default function RestaurantLayout({ children }) {
  return (
    <div>
      <header style={{
        backgroundColor: "#7c2d12",
        color: "white",
        padding: "20px",
        textAlign: "center"
      }}>
        <h1>Food Paradise</h1>

        <nav>
          <a href="/lab-21/question-3/template2"
            style={{ color: "white", margin: "15px" }}>
            Home
          </a>

          <a href="#menu"
            style={{ color: "white", margin: "15px" }}>
            Menu
          </a>

          <a href="#contact"
            style={{ color: "white", margin: "15px" }}>
            Contact
          </a>
        </nav>
      </header>

      <main>{children}</main>

      <footer style={{
        backgroundColor: "#7c2d12",
        color: "white",
        padding: "20px",
        textAlign: "center"
      }}>
        <p>© 2026 Food Paradise Restaurant</p>
      </footer>
    </div>
  );
}