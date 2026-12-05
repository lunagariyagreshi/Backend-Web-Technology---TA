import styles from "./template.module.css";

export default function Question2() {
  return (
    <div className={styles.page}>

      {/* Header */}
      <header className={styles.header}>
        <h1>TechSolutions</h1>

        <nav className={styles.nav}>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className={styles.hero}>
        <h2>Welcome to TechSolutions</h2>

        <p>
          We provide modern technology solutions
          for your business.
        </p>

        <button>Explore More</button>
      </section>

      {/* Services */}
      <section id="services" className={styles.services}>
        <h2>Our Services</h2>

        <div className={styles.serviceCards}>

          <div className={styles.card}>
            <h3>Web Development</h3>
            <p>We create modern websites.</p>
          </div>

          <div className={styles.card}>
            <h3>App Development</h3>
            <p>We develop mobile applications.</p>
          </div>

          <div className={styles.card}>
            <h3>Digital Marketing</h3>
            <p>We promote your business online.</p>
          </div>

        </div>
      </section>

      {/* Contact */}
      <section id="contact" className={styles.services}>
        <h2>Contact Us</h2>
        <p>Email: info@techsolutions.com</p>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>© 2026 TechSolutions. All Rights Reserved.</p>
      </footer>

    </div>
  );
}