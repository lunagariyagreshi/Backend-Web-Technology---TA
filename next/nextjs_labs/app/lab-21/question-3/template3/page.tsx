export default function Education() {
  return (
    <div style={{
      backgroundColor: "#eff6ff",
      color: "#1e3a8a",
      minHeight: "80vh",
      padding: "30px",
      textAlign: "center"
    }}>

      <section style={{
        backgroundColor: "#bfdbfe",
        padding: "60px"
      }}>
        <h1>Learn Something New Every Day</h1>
        <p>Improve your skills with professional courses.</p>
        <button>Explore Courses</button>
      </section>

      <section id="courses">
        <h2>Our Popular Courses</h2>

        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          flexWrap: "wrap"
        }}>
          <div>
            <h3>Web Development</h3>
            <p>Learn HTML, CSS and JavaScript.</p>
          </div>

          <div>
            <h3>Python Programming</h3>
            <p>Learn Python from basics.</p>
          </div>

          <div>
            <h3>Data Science</h3>
            <p>Learn data analysis and machine learning.</p>
          </div>
        </div>
      </section>

      <section id="about">
        <h2>About Our Academy</h2>
        <p>We provide quality education for everyone.</p>
      </section>

    </div>
  );
}