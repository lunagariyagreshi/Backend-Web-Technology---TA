import styles from "./style.module.css";

export default function Question1() {
  return (
    <div className={styles.container}>

      <header className={styles.header}>
        <h1>My Static Website</h1>
        <p>Welcome to my website</p>
      </header>

      <nav className={styles.navbar}>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>

      <section id="home" className={styles.content}>
        <div className={styles.card}>
          <h2>Home Page</h2>
          <p>Welcome to our static website created using Next.js.</p>
        </div>
      </section>

      <section id="about" className={styles.content}>
        <div className={styles.card}>
          <h2>About Us</h2>
          <p>We are learning HTML, CSS and Next.js.</p>
        </div>
      </section>

      <section id="contact" className={styles.content}>
        <div className={styles.card}>
          <h2>Contact Us</h2>
          <p>Email: student@example.com</p>
          <p>Phone: 9876543210</p>
        </div>
      </section>

      <footer className={styles.footer}>
        <p>Copyright 2026 My Static Website</p>
      </footer>

    </div>
  );
}