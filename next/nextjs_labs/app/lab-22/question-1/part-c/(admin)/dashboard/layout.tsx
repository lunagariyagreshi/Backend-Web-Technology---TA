export default function AdminLayout({ children }) {
  return (
    <div style={{ backgroundColor: "#eeeeee", padding: "20px" }}>
      <header>
        <h1>Admin Panel</h1>
        <hr />
      </header>

      <main>{children}</main>

      <footer>
        <hr />
        <p>Admin Footer</p>
      </footer>
    </div>
  );
}