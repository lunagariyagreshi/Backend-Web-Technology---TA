export default function ClientLayout({ children }) {
  return (
    <div style={{ backgroundColor: "#e3f2fd", padding: "20px" }}>
      <header>
        <h1>Client Website</h1>
        <hr />
      </header>

      <main>{children}</main>

      <footer>
        <hr />
        <p>Client Footer</p>
      </footer>
    </div>
  );
}