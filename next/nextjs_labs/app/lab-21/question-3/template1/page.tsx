export default function Portfolio() {
  return (
    <div style={{
      backgroundColor: "#f3f4f6",
      minHeight: "80vh",
      padding: "40px",
      textAlign: "center"
    }}>

      <section style={{
        backgroundColor: "#1e293b",
        color: "white",
        padding: "60px"
      }}>
        <h1>Hello, I am a Web Developer</h1>
        <p>I build modern and responsive websites.</p>
        <button>View My Work</button>
      </section>

      <section id="about">
        <h2>About Me</h2>
        <p>I am passionate about web development and technology.</p>
      </section>

      <section id="projects">
        <h2>My Projects</h2>
        <p>Portfolio Website | Student Management | E-commerce</p>
      </section>

    </div>
  );
}