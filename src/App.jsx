
import "./App.css";

function App() {
  const skills = [
    "HTML", "CSS", "JavaScript", "React",
    "Node.js", "Express.js", "MongoDB",
    "Python", "Java", "Git & GitHub"
  ];

  // MY PROJECTS
  const projects = [
    {
      name: "Income & Expense Tracker",
      description:
        "A financial tracking application to manage income, expenses and monitor transactions.",
      tech: "Web Development",
      github:
        "https://github.com/kakumurimounika3-sketch/income-expense-tracker",
      live: ""
    },
    {
      name: "ShopEase - E-Commerce",
      description:
        "An e-commerce application designed to provide an online shopping experience with product management.",
      tech: "Web Development",
      github:
        "https://github.com/kakumurimounika3-sketch/ShopEase-Ecommerce-Store",
      live: ""
    },
    {
      name: "Task Management System",
      description:
        "A task management application with REST APIs to create, view, update and delete tasks.",
      tech: "Node.js • Express.js • MongoDB",
      github:
        "https://github.com/Vyshnavi-0409/task-management-system",
      live: ""
    },
    {
      name: "Medicine Reminder Application",
      description:
        "A web application that helps users manage medicines, dosages and reminders. Includes user authentication and medicine management.",
      tech: "React • Node.js • Express • MongoDB",
      github:
        "https://github.com/Vyshnavi-0409/Medicine-Reminder-Application",
      live: ""
    }
  ];

  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <nav className="navbar">
        <h2>Vyshnavi<span>.</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="intro">HELLO, I'M</p>

          <h1>CH. <span>Vyshnavi</span></h1>

          <h2>Aspiring Software Developer</h2>

          <p className="hero-description">
            Passionate about building modern web applications,
            learning new technologies and solving real-world problems.
          </p>

          <div className="buttons">
            <a href="#projects" className="btn primary">
              View My Work
            </a>

            <a
              href="https://www.linkedin.com/in/chapala-vyshnavi-57b08a3b2"
              target="_blank"
              rel="noreferrer"
              className="btn secondary"
            >
              LinkedIn ↗
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/Vyshnavi-0409"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/chapala-vyshnavi-57b08a3b2"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="hero-card">
          <div className="profile-circle">V</div>
          <h2>CH. Vyshnavi</h2>
          <p>Software Developer</p>
          <div className="card-line"></div>
          <p>Creative Thinker | Developer | Learner</p>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section" id="about">
        <p className="section-tag">GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>

        <p className="about-text">
          I am CH. Vyshnavi, a B.E. student specializing in
          Computer Science and Engineering (AI & ML) at
          Prathyusha Engineering College. I am an aspiring
          software developer interested in web development
          and modern technologies. I enjoy creating useful
          applications and improving my programming skills
          through practical projects.
        </p>

        <div className="info-grid">
          <div><strong>Name:</strong> CH. Vyshnavi</div>
          <div><strong>Degree:</strong> B.E. CSE AIML</div>
          <div><strong>College:</strong> Prathyusha Engineering College</div>
          <div><strong>Graduation:</strong> 2028</div>
          <div><strong>Interest:</strong> Full Stack Development</div>
          <div><strong>Focus:</strong> Software Development</div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section" id="skills">
        <p className="section-tag">WHAT I KNOW</p>
        <h2>Technical <span>Skills</span></h2>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section" id="projects">
        <p className="section-tag">MY RECENT WORK</p>
        <h2>Featured <span>Projects</span></h2>

        <div className="projects-grid">

          {projects.map((project, index) => (
            <div className="project-card" key={index}>

              <div className="project-icon">✦</div>

              <h3>{project.name}</h3>

              <p>{project.description}</p>

              <p className="tech">{project.tech}</p>

              <div className="buttons">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn secondary"
                >
                  GitHub ↗
                </a>

                {project.live ? (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="btn primary"
                  >
                    Live Demo ↗
                  </a>
                ) : (
                  <span className="btn primary">
                    Demo Coming Soon
                  </span>
                )}

              </div>

            </div>
          ))}

        </div>
      </section>

      {/* RESUME */}
      <section className="section resume-section">
        <p className="section-tag">MY EXPERIENCE & EDUCATION</p>
        <h2>My <span>Resume</span></h2>

        <p>
          Explore my resume to know more about my education,
          technical skills, projects, internship and achievements.
        </p>

        <div className="buttons">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="btn primary"
          >
            View Resume ↗
          </a>

          <a
            href="/resume.pdf"
            download="Vyshnavi-Resume.pdf"
            className="btn secondary"
          >
            Download Resume ↓
          </a>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact-section" id="contact">
        <p className="section-tag">LET'S CONNECT</p>
        <h2>Contact <span>Me</span></h2>

        <p>
          Interested in connecting or discussing opportunities?
          Find me on these platforms.
        </p>

        <div className="buttons">
          <a
            href="mailto:vyshugovind@gmail.com"
            className="btn primary"
          >
            Email Me ↗
          </a>

          <a
            href="https://www.linkedin.com/in/chapala-vyshnavi-57b08a3b2"
            target="_blank"
            rel="noreferrer"
            className="btn secondary"
          >
            LinkedIn ↗
          </a>

          <a
            href="https://github.com/Vyshnavi-0409"
            target="_blank"
            rel="noreferrer"
            className="btn secondary"
          >
            GitHub ↗
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <h3>CH. Vyshnavi<span>.</span></h3>
        <p>© 2026 CH. Vyshnavi. All Rights Reserved.</p>
        <a href="#home">Back to Top ↑</a>
      </footer>

    </div>
  );
}

export default App;
