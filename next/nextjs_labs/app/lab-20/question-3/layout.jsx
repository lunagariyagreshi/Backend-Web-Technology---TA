import "bootstrap/dist/css/bootstrap.min.css";

export default function BootstrapLayout({ children }) {
  return (
    <div>
      <header className="bg-primary text-white text-center p-4">
        <h1>My Bootstrap Website</h1>
      </header>

      <nav className="navbar navbar-dark bg-dark">
        <div className="container">
          <span className="navbar-brand">
            Next.js Application
          </span>
        </div>
      </nav>

      <main className="container my-4">
        {children}
      </main>

      <footer className="bg-dark text-white text-center p-3">
        <p className="mb-0">Copyright 2026</p>
      </footer>
    </div>
  );
}