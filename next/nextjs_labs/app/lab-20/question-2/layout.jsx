export default function Layout({ children }) {
  return (
    <div>
      <header style={{backgroundColor:"brown", textAlign:"center", height:"60px"}}>
        <h1>My Next.js Website</h1>
      </header>

      <nav style={{backgroundColor:"black", textAlign:"center", height:"60px"}}>
        <h3>Navigation Bar</h3>
      </nav>

      <main>
        {children}
      </main>

      <footer style={{backgroundColor:"brown", textAlign:"center", height:"60px"}}>
        <p>Copyright 2026 My Website</p>
      </footer>
    </div>
  );
}