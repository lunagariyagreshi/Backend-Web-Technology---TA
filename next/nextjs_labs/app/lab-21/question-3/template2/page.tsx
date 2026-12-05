export default function Restaurant() {
  return (
    <div style={{
      backgroundColor: "#fff7ed",
      color: "#7c2d12",
      minHeight: "80vh",
      padding: "30px",
      textAlign: "center"
    }}>

      <section style={{
        backgroundColor: "#fed7aa",
        padding: "60px"
      }}>
        <h1>Welcome to Food Paradise</h1>
        <p>Delicious Food, Wonderful Experience!</p>
        <button>Order Now</button>
      </section>

      <section id="menu">
        <h2>Our Special Menu</h2>

        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          flexWrap: "wrap"
        }}>
          <div>
            <h3>Pizza</h3>
            <p>Cheesy and delicious pizza.</p>
          </div>

          <div>
            <h3>Burger</h3>
            <p>Fresh and tasty burgers.</p>
          </div>

          <div>
            <h3>Pasta</h3>
            <p>Italian-style creamy pasta.</p>
          </div>
        </div>
      </section>

      <section id="contact">
        <h2>Contact Us</h2>
        <p>Email: food@example.com</p>
      </section>

    </div>
  );
}